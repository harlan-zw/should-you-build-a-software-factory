import type { CrowdSurge, LiveReactionBurst, LiveState, LiveWsEvent, ReactionId } from '#shared/live'
import { useLocalStorage, useSessionStorage } from '@vueuse/core'
import { useRoute, useRuntimeConfig } from 'nuxt/app'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { computeCrowdSurge, createInitialLiveState, SURGE_WINDOW_MS } from '#shared/live'

function newDeviceId() {
  if (typeof crypto !== 'undefined' && 'getRandomValues' in crypto) {
    const bytes = crypto.getRandomValues(new Uint8Array(12))
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
  }
  return `dev-${Math.random().toString(36).slice(2, 12)}`
}

/**
 * Module-scoped persistent live hub connection on the client.
 * Survives Nuxt dynamic route transitions (`/1` -> `/2` -> `/3`) without closing the WebSocket,
 * dropping streaming emojis, or causing reconnect latency on every slide advance.
 */
const sharedState = shallowRef<LiveState>(createInitialLiveState())
const sharedConnected = ref(false)
const sharedBursts = ref<LiveReactionBurst[]>([])
const sharedSurgeBursts = ref<LiveReactionBurst[]>([])
const sharedSurgeClock = ref(Date.now())
const sharedLastPulseAt = ref(0)
const sharedPulsing = ref(false)

const seenBurstIds = new Set<string>()
let sharedSocket: WebSocket | null = null
let activeApiBase = ''
let activeRefCount = 0
let reconnectTimer: ReturnType<typeof setTimeout> | null = null
let closeGraceTimer: ReturnType<typeof setTimeout> | null = null
let pollTimer: ReturnType<typeof setInterval> | null = null
let heartbeatTimer: ReturnType<typeof setInterval> | null = null
let pulseTimer: ReturnType<typeof setTimeout> | null = null
let reconnectDelay = 1000
let visibilityBound = false
let lastServerMessageAt = 0
let lastHostPos: { index: number, click: number, roomKey?: string } | null = null

function ingestBurst(burst: LiveReactionBurst) {
  if (seenBurstIds.has(burst.id))
    return
  seenBurstIds.add(burst.id)
  if (seenBurstIds.size > 400) {
    const first = seenBurstIds.values().next().value
    if (first)
      seenBurstIds.delete(first)
  }
  const now = Date.now()
  sharedSurgeClock.value = now
  sharedLastPulseAt.value = now
  sharedPulsing.value = true
  if (pulseTimer)
    clearTimeout(pulseTimer)
  pulseTimer = setTimeout(() => {
    sharedPulsing.value = false
  }, 950)

  sharedBursts.value = [...sharedBursts.value.slice(-32), burst]
  const cutoff = now - SURGE_WINDOW_MS
  sharedSurgeBursts.value = [...sharedSurgeBursts.value.filter(item => item.at >= cutoff), { ...burst, at: now }].slice(-48)

  setTimeout(() => {
    sharedBursts.value = sharedBursts.value.filter(item => item.id !== burst.id)
  }, 3600)
  setTimeout(() => {
    const nextNow = Date.now()
    sharedSurgeClock.value = nextNow
    sharedSurgeBursts.value = sharedSurgeBursts.value.filter(item => item.at >= nextNow - SURGE_WINDOW_MS)
  }, SURGE_WINDOW_MS + 150)
}

function applyState(next: LiveState, emitRecent = false) {
  sharedState.value = next
  if (emitRecent) {
    const cutoff = Date.now() - 4500
    for (const item of next.recent) {
      if (item.at >= cutoff)
        ingestBurst(item)
    }
  }
}

async function fetchSharedState(emitRecent = true) {
  if (!import.meta.client)
    return
  try {
    const next = await $fetch<LiveState>(`${activeApiBase}/api/live`, { timeout: 5000 })
    applyState(next, emitRecent)
  }
  catch {
    // Transient offline / Wi-Fi hiccup; next poll or WS reconnect recovers silently.
  }
}

function scheduleReconnect() {
  if (activeRefCount <= 0 || reconnectTimer)
    return
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null
    ensureSocket()
  }, reconnectDelay)
  reconnectDelay = Math.min(reconnectDelay * 1.6, 8_000)
}

function ensureSocket() {
  if (!import.meta.client || activeRefCount <= 0)
    return
  if (sharedSocket && (sharedSocket.readyState === WebSocket.OPEN || sharedSocket.readyState === WebSocket.CONNECTING))
    return

  let url: string
  if (activeApiBase) {
    const parsed = new URL(activeApiBase)
    const protocol = parsed.protocol === 'https:' ? 'wss:' : 'ws:'
    url = `${protocol}//${parsed.host}/_ws`
  }
  else {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    url = `${protocol}//${window.location.host}/_ws`
  }

  let ws: WebSocket
  try {
    ws = new WebSocket(url)
  }
  catch {
    scheduleReconnect()
    return
  }
  sharedSocket = ws

  ws.addEventListener('open', () => {
    if (sharedSocket !== ws)
      return
    sharedConnected.value = true
    reconnectDelay = 1000
    lastServerMessageAt = Date.now()
    // If Wi-Fi dropped and just recovered mid-talk, immediately snap phones to current host slide.
    if (lastHostPos) {
      ws.send(JSON.stringify({
        _tag: 'slide',
        index: lastHostPos.index,
        click: lastHostPos.click,
        roomKey: lastHostPos.roomKey || undefined,
      }))
    }
  })

  ws.addEventListener('message', (event) => {
    if (sharedSocket !== ws)
      return
    lastServerMessageAt = Date.now()
    try {
      const msg = JSON.parse(String(event.data)) as LiveWsEvent
      if (msg._tag === 'state') {
        applyState(msg.state, false)
      }
      else if (msg._tag === 'reaction') {
        applyState(msg.state, false)
        ingestBurst(msg.burst)
      }
    }
    catch {
      // Ignore non-JSON frames (e.g. pong).
    }
  })

  ws.addEventListener('close', () => {
    if (sharedSocket !== ws)
      return
    sharedConnected.value = false
    sharedSocket = null
    if (activeRefCount > 0)
      scheduleReconnect()
  })

  ws.addEventListener('error', () => {
    if (sharedSocket === ws)
      ws.close()
  })
}

function onNetworkOrFocusRecover() {
  if (activeRefCount <= 0)
    return
  if (document.visibilityState === 'hidden')
    return
  reconnectDelay = 600
  void fetchSharedState(false)
  if (sharedSocket && sharedSocket.readyState === WebSocket.OPEN && Date.now() - lastServerMessageAt > 15_000) {
    // Force recycle potentially half-open mobile socket after sleep/network switch.
    sharedSocket.close()
  }
  else {
    ensureSocket()
  }
}

function acquireConnection(nextApiBase: string) {
  if (!import.meta.client)
    return
  if (closeGraceTimer) {
    clearTimeout(closeGraceTimer)
    closeGraceTimer = null
  }
  const baseChanged = activeApiBase !== nextApiBase
  activeApiBase = nextApiBase
  activeRefCount += 1

  if (baseChanged && sharedSocket) {
    const old = sharedSocket
    sharedSocket = null
    sharedConnected.value = false
    old.close()
  }

  if (activeRefCount === 1 || baseChanged)
    void fetchSharedState(false)

  ensureSocket()

  if (!pollTimer) {
    pollTimer = setInterval(() => {
      if (!sharedConnected.value && activeRefCount > 0)
        void fetchSharedState(true)
    }, 2500)
  }
  if (!heartbeatTimer) {
    heartbeatTimer = setInterval(() => {
      if (!sharedSocket || sharedSocket.readyState !== WebSocket.OPEN)
        return
      // Detect silent half-open mobile sockets (e.g. Wi-Fi -> 5G handoff where `close` never fires).
      if (lastServerMessageAt > 0 && Date.now() - lastServerMessageAt > 26_000) {
        sharedSocket.close()
        return
      }
      try {
        sharedSocket.send(JSON.stringify({ _tag: 'ping' }))
      }
      catch {
        sharedSocket.close()
      }
    }, 12_000)
  }
  if (!visibilityBound) {
    visibilityBound = true
    document.addEventListener('visibilitychange', onNetworkOrFocusRecover)
    window.addEventListener('online', onNetworkOrFocusRecover)
  }
}

function releaseConnection() {
  if (!import.meta.client)
    return
  activeRefCount = Math.max(0, activeRefCount - 1)
  if (activeRefCount > 0)
    return
  // Grace period lets Nuxt route transitions (`/1` -> `/2`) keep the exact same WebSocket open.
  closeGraceTimer = setTimeout(() => {
    closeGraceTimer = null
    if (activeRefCount > 0)
      return
    if (reconnectTimer) {
      clearTimeout(reconnectTimer)
      reconnectTimer = null
    }
    if (pollTimer) {
      clearInterval(pollTimer)
      pollTimer = null
    }
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer)
      heartbeatTimer = null
    }
    if (visibilityBound) {
      visibilityBound = false
      document.removeEventListener('visibilitychange', onNetworkOrFocusRecover)
      window.removeEventListener('online', onNetworkOrFocusRecover)
    }
    sharedSocket?.close()
    sharedSocket = null
    sharedConnected.value = false
  }, 600)
}

/**
 * Real-time connection to the Cloudflare Durable Object live hub (`/_ws` + HTTP fallback).
 *
 * - Persistent client singleton: never tears down or reconnects when advancing slides (`/1` -> `/2`).
 * - Supports `?prod=1` on localhost to present 100% offline-safe off local SSD while syncing live
 *   with production whenever Wi-Fi is available.
 */
export function useLiveDeck(options: { mode?: 'stage' | 'presenter' | 'viewer' } = {}) {
  const mode = options.mode ?? 'viewer'
  const route = useRoute()
  const config = useRuntimeConfig()

  const deviceId = useLocalStorage('deckLiveDeviceId', newDeviceId)
  const roomKey = useSessionStorage('roomKey', '')
  const hostFlag = useSessionStorage('deckHost', '')
  const prodFlag = useSessionStorage('deckLiveProd', '')

  const useProdRemote = computed(() =>
    prodFlag.value === '1' || route.query.prod === '1' || route.query.prod === 'true',
  )

  const apiBase = computed(() => {
    if (!useProdRemote.value)
      return ''
    try {
      const liveUrl = String(config.public.liveUrl ?? 'https://software-factory.harlanzw.com/live')
      return new URL(liveUrl).origin
    }
    catch {
      return ''
    }
  })

  const surge = computed<CrowdSurge>(() => computeCrowdSurge(sharedSurgeBursts.value, sharedSurgeClock.value))

  const isHost = computed(() => {
    if (mode === 'presenter')
      return true
    if (mode === 'viewer')
      return false
    if (
      hostFlag.value === '1'
      || Boolean(roomKey.value)
      || route.query.host === '1'
      || route.query.host === 'true'
      || (typeof route.query.roomKey === 'string' && route.query.roomKey.length > 0)
    ) {
      return true
    }
    if (import.meta.client) {
      const host = window.location.hostname
      return host === 'localhost' || host === '127.0.0.1'
    }
    return false
  })

  async function broadcastSlide(index: number, click: number) {
    if (!import.meta.client || !isHost.value)
      return
    const key = roomKey.value || (typeof route.query.roomKey === 'string' ? route.query.roomKey : '')
    lastHostPos = { index, click, roomKey: key || undefined }
    if (sharedSocket && sharedSocket.readyState === WebSocket.OPEN) {
      sharedSocket.send(JSON.stringify({
        _tag: 'slide',
        index,
        click,
        roomKey: key || undefined,
      }))
      return
    }
    try {
      const next = await $fetch<LiveState>(`${apiBase.value}/api/live/slide`, {
        method: 'POST',
        body: { index, click },
        headers: key ? { 'x-room-key': key } : {},
        timeout: 5000,
      })
      applyState(next, false)
    }
    catch {
      // Unauthorized or offline; presenter navigation itself is never blocked.
    }
  }

  async function resetReactions() {
    if (!import.meta.client || !isHost.value)
      return
    const key = roomKey.value || (typeof route.query.roomKey === 'string' ? route.query.roomKey : '')
    try {
      const next = await $fetch<LiveState>(`${apiBase.value}/api/live/reset`, {
        method: 'POST',
        headers: key ? { 'x-room-key': key } : {},
      })
      sharedBursts.value = []
      sharedSurgeBursts.value = []
      applyState(next, false)
    }
    catch {
      // Unauthorized or offline; ignore.
    }
  }

  async function sendReaction(emoji: ReactionId, slide: number) {
    if (!import.meta.client)
      return

    if (sharedSocket && sharedSocket.readyState === WebSocket.OPEN) {
      sharedSocket.send(JSON.stringify({ _tag: 'react', emoji, slide, deviceId: deviceId.value }))
      return
    }

    const optimisticId = `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
    ingestBurst({ id: optimisticId, emoji, slide, at: Date.now() })
    try {
      const res = await $fetch<{ accepted: boolean, burst?: LiveReactionBurst, state: LiveState }>(`${apiBase.value}/api/live/react`, {
        method: 'POST',
        body: { emoji, slide, deviceId: deviceId.value },
        timeout: 5000,
      })
      if (res.burst)
        seenBurstIds.add(res.burst.id)
      applyState(res.state, false)
    }
    catch {
      // Ignore network hiccup on reaction tap.
    }
  }

  onMounted(() => {
    if (typeof route.query.roomKey === 'string' && route.query.roomKey)
      roomKey.value = route.query.roomKey
    if (route.query.host === '1' || route.query.host === 'true')
      hostFlag.value = '1'
    if (route.query.prod === '1' || route.query.prod === 'true')
      prodFlag.value = '1'

    acquireConnection(apiBase.value)
  })

  onBeforeUnmount(() => {
    releaseConnection()
  })

  return {
    state: sharedState,
    connected: sharedConnected,
    bursts: sharedBursts,
    surge,
    pulsing: sharedPulsing,
    lastPulseAt: sharedLastPulseAt,
    isHost,
    sendReaction,
    broadcastSlide,
    resetReactions,
    fetchState: fetchSharedState,
  }
}
