import type { H3Event } from 'h3'
import type { LiveReactionBurst, LiveState, LiveWsEvent, ReactionId } from '../../shared/live'
import { getRequestHeaders, getRequestURL, readRawBody } from 'h3'
import {
  applyLiveReaction,
  applyLiveSlide,
  createEmptyReactionCounts,
  createInitialLiveState,
  pruneRecentReactions,
} from '../../shared/live'

/**
 * Edge-coordinated live slide + reaction store.
 *
 * - On Cloudflare Workers (`cloudflare-durable` preset), HTTP requests forward into the single
 *   `$DurableObject` instance via `event.context.cloudflare.durableFetch()`, persist state to
 *   SQLite-backed Durable Object storage, and broadcast via Hibernating WebSockets (`durable.publish`).
 * - In local `nuxt dev` / Vitest, state runs in memory and broadcasts to connected local WS peers.
 */
interface DurableStorageLike {
  get: <T>(key: string) => Promise<T | undefined>
  put: (key: string, value: unknown) => Promise<void>
}

interface CfWebSocketLike {
  send: (data: string) => void
}

interface DurableLike {
  ctx?: { storage?: DurableStorageLike, getWebSockets?: () => CfWebSocketLike[] }
  publish?: (topic: string, data: string) => void
}

interface CloudflareContext {
  durable?: DurableLike
  durableFetch?: (req?: Request) => Promise<Response>
}

interface WsPeerLike {
  send: (data: string) => void
}

const STORAGE_KEY = 'live:state:v1'
const RATE_LIMIT_MS = 140

let state: LiveState = createInitialLiveState()
let hydrated = false
const lastReactByDevice = new Map<string, number>()
const localPeers = new Set<WsPeerLike>()
let activeDurable: DurableLike | null = null

function cfContext(event?: H3Event): CloudflareContext | undefined {
  return (event?.context as { cloudflare?: CloudflareContext } | undefined)?.cloudflare
}

/**
 * If an HTTP request arrives on a stateless Worker isolate while `$DurableObject` is configured,
 * forward it directly into the Durable Object so all reads/writes hit one consistent coordinator.
 *
 * Nitro's outer Worker handler consumes `request.arrayBuffer()` before h3 runs, so for non-GET/HEAD
 * requests we reconstruct a fresh `Request` from h3's buffered raw body before calling `durableFetch`.
 */
export async function forwardToDurableIfNeeded(event: H3Event): Promise<Response | null> {
  const cf = cfContext(event)
  if (!cf?.durableFetch || cf.durable)
    return null
  const method = event.method || 'GET'
  if (method === 'GET' || method === 'HEAD')
    return cf.durableFetch()

  const url = getRequestURL(event).toString()
  const headers = new Headers()
  for (const [key, value] of Object.entries(getRequestHeaders(event))) {
    if (value !== undefined)
      headers.set(key, value)
  }
  const rawBody = await readRawBody(event, false)
  const init: RequestInit = { method, headers }
  if (rawBody && rawBody.length > 0)
    init.body = new Uint8Array(rawBody)
  return cf.durableFetch(new Request(url, init))
}

function getDurable(event?: H3Event): DurableLike | null {
  const durable = cfContext(event)?.durable ?? activeDurable
  if (durable)
    activeDurable = durable
  return durable
}

async function ensureHydrated(durable: DurableLike | null) {
  if (hydrated)
    return
  hydrated = true
  const storage = durable?.ctx?.storage
  if (!storage)
    return
  try {
    const saved = await storage.get<LiveState>(STORAGE_KEY)
    if (saved && typeof saved === 'object' && saved.position) {
      state = {
        ...createInitialLiveState(),
        ...saved,
        reactions: { ...createEmptyReactionCounts(), ...(saved.reactions ?? {}) },
        viewers: 0,
      }
    }
  }
  catch {
    // Start fresh if storage is empty or unreadable.
  }
}

async function persist(durable: DurableLike | null) {
  const storage = durable?.ctx?.storage
  if (!storage)
    return
  try {
    await storage.put(STORAGE_KEY, {
      position: state.position,
      reactions: state.reactions,
      slideReactions: state.slideReactions,
      recent: state.recent,
    })
  }
  catch {
    // Non-fatal; in-memory DO state stays current.
  }
}

function liveViewerCount(durable: DurableLike | null): number {
  const cfSockets = durable?.ctx?.getWebSockets?.()
  if (Array.isArray(cfSockets))
    return cfSockets.length
  return localPeers.size
}

function snapshot(durable: DurableLike | null, now = Date.now()): LiveState {
  state = {
    ...state,
    recent: pruneRecentReactions(state.recent, now),
    viewers: liveViewerCount(durable),
  }
  return state
}

function broadcast(durable: DurableLike | null, payload: LiveWsEvent) {
  const encoded = JSON.stringify(payload)
  // On Cloudflare Durable Objects, `ctx.getWebSockets()` returns ALL live & hibernated sockets
  // (unlike crossws's ephemeral in-memory peer set which empties across hibernation).
  const cfSockets = durable?.ctx?.getWebSockets?.()
  if (Array.isArray(cfSockets)) {
    for (const ws of cfSockets) {
      try {
        ws.send(encoded)
      }
      catch {
        // Socket closing/closed; skip.
      }
    }
    return
  }
  if (durable?.publish) {
    try {
      durable.publish('live', encoded)
      return
    }
    catch {
      // Fall through to local peers if publish is unavailable.
    }
  }
  for (const peer of localPeers) {
    try {
      peer.send(encoded)
    }
    catch {
      localPeers.delete(peer)
    }
  }
}

export function registerWsPeer(peer: WsPeerLike, durable?: DurableLike | null) {
  if (durable)
    activeDurable = durable
  localPeers.add(peer)
}

export function unregisterWsPeer(peer: WsPeerLike) {
  localPeers.delete(peer)
}

export async function getLiveState(event?: H3Event): Promise<LiveState> {
  const durable = getDurable(event)
  await ensureHydrated(durable)
  return snapshot(durable)
}

export async function setLiveSlide(index: number, click: number, event?: H3Event): Promise<LiveState> {
  const durable = getDurable(event)
  await ensureHydrated(durable)
  const now = Date.now()
  state = applyLiveSlide(state, index, click, now)
  const current = snapshot(durable, now)
  await persist(durable)
  broadcast(durable, { _tag: 'state', state: current })
  return current
}

export async function recordLiveReaction(
  emoji: ReactionId,
  slide: number,
  deviceId: string,
  event?: H3Event,
): Promise<{ accepted: boolean, burst?: LiveReactionBurst, state: LiveState }> {
  const durable = getDurable(event)
  await ensureHydrated(durable)
  const now = Date.now()
  const prev = lastReactByDevice.get(deviceId) ?? 0
  if (now - prev < RATE_LIMIT_MS)
    return { accepted: false, state: snapshot(durable, now) }

  lastReactByDevice.set(deviceId, now)
  if (lastReactByDevice.size > 2000) {
    for (const [k, ts] of lastReactByDevice) {
      if (now - ts > 10_000)
        lastReactByDevice.delete(k)
    }
  }

  const burst: LiveReactionBurst = {
    id: `${now.toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    emoji,
    slide,
    at: now,
  }
  state = applyLiveReaction(state, burst, now)
  const current = snapshot(durable, now)
  await persist(durable)
  broadcast(durable, { _tag: 'reaction', burst, state: current })
  return { accepted: true, burst, state: current }
}

export async function resetLiveReactions(event?: H3Event): Promise<LiveState> {
  const durable = getDurable(event)
  await ensureHydrated(durable)
  const now = Date.now()
  state = {
    ...state,
    reactions: createEmptyReactionCounts(),
    slideReactions: {},
    recent: [],
  }
  const current = snapshot(durable, now)
  await persist(durable)
  broadcast(durable, { _tag: 'state', state: current })
  return current
}

export async function notifyViewerChange(durable?: DurableLike | null) {
  const target = durable ?? activeDurable
  await ensureHydrated(target)
  const current = snapshot(target)
  broadcast(target, { _tag: 'state', state: current })
}
