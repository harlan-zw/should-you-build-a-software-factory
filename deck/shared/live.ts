/**
 * Live audience sync, reactions, and companion hub vocabulary.
 * Pure data and pure functions shared by Cloudflare Durable Object handlers,
 * the stage overlay, and the mobile `/live` companion page.
 */

export const REACTIONS = [
  { id: 'fire', emoji: '🔥', label: 'Fire', color: '#f59e0b' },
  { id: 'mindblown', emoji: '🤯', label: 'Mind blown', color: '#a78bfa' },
  { id: 'ship', emoji: '🚀', label: 'Ship it', color: '#34d399' },
  { id: 'laugh', emoji: '😂', label: 'Lol', color: '#fbbf24' },
  { id: 'bot', emoji: '🤖', label: 'AI Slop', color: '#c084fc' },
  { id: 'clap', emoji: '👏', label: 'Clap', color: '#f472b6' },
] as const

export type ReactionId = typeof REACTIONS[number]['id']

export const REACTION_IDS: readonly ReactionId[] = REACTIONS.map(r => r.id)

export const REACTION_MAP = Object.fromEntries(
  REACTIONS.map(r => [r.id, r]),
) as Record<ReactionId, typeof REACTIONS[number]>

export interface LiveSlidePosition {
  index: number
  click: number
  updatedAt: number
}

export interface LiveReactionBurst {
  id: string
  emoji: ReactionId
  slide: number
  at: number
}

export interface LiveState {
  position: LiveSlidePosition
  reactions: Record<ReactionId, number>
  slideReactions: Record<number, number>
  recent: LiveReactionBurst[]
  viewers: number
}

export type LiveWsEvent
  = | { _tag: 'state', state: LiveState }
    | { _tag: 'reaction', burst: LiveReactionBurst, state: LiveState }

export type ParseResult<T> = { _tag: 'Ok', value: T } | { _tag: 'Err', message: string }

/** Maximum recent bursts kept for floating stage animations and surge detection. */
export const MAX_RECENT_REACTIONS = 48
/** Bursts older than this window age out of the floating feed. */
export const RECENT_WINDOW_MS = 12_000
/** Rolling window used to detect audience excitement surges on stage. */
export const SURGE_WINDOW_MS = 5_000

export type CrowdSurgeLevel = 'calm' | 'warm' | 'surge' | 'overload'

export interface CrowdSurge {
  count: number
  level: CrowdSurgeLevel
  dominant: ReactionId | null
}

/**
 * Pure surge detector: measures how fast the room is reacting in the last 5 seconds
 * so the stage can escalate from calm single floats -> surge telemetry -> factory overload confetti.
 */
export function computeCrowdSurge(
  recent: readonly LiveReactionBurst[],
  now = Date.now(),
): CrowdSurge {
  const cutoff = now - SURGE_WINDOW_MS
  const tally = new Map<ReactionId, number>()
  let count = 0
  for (const item of recent) {
    if (item.at < cutoff)
      continue
    count += 1
    tally.set(item.emoji, (tally.get(item.emoji) ?? 0) + 1)
  }
  let dominant: ReactionId | null = null
  let best = 0
  for (const [id, n] of tally) {
    if (n > best) {
      best = n
      dominant = id
    }
  }
  const level: CrowdSurgeLevel = count >= 12
    ? 'overload'
    : count >= 5
      ? 'surge'
      : count >= 2
        ? 'warm'
        : 'calm'
  return { count, level, dominant }
}

export function createEmptyReactionCounts(): Record<ReactionId, number> {
  return {
    fire: 0,
    mindblown: 0,
    ship: 0,
    laugh: 0,
    bot: 0,
    clap: 0,
  }
}

export function createInitialLiveState(now = Date.now()): LiveState {
  return {
    position: { index: 1, click: 0, updatedAt: now },
    reactions: createEmptyReactionCounts(),
    slideReactions: {},
    recent: [],
    viewers: 0,
  }
}

export function pruneRecentReactions(
  recent: readonly LiveReactionBurst[],
  now = Date.now(),
): LiveReactionBurst[] {
  const cutoff = now - RECENT_WINDOW_MS
  return recent
    .filter(item => item.at >= cutoff)
    .slice(-MAX_RECENT_REACTIONS)
}

export function applyLiveSlide(
  state: LiveState,
  index: number,
  click: number,
  now = Date.now(),
): LiveState {
  return {
    ...state,
    position: { index, click, updatedAt: now },
    recent: pruneRecentReactions(state.recent, now),
  }
}

export function applyLiveReaction(
  state: LiveState,
  burst: LiveReactionBurst,
  now = burst.at,
): LiveState {
  const reactions = {
    ...state.reactions,
    [burst.emoji]: (state.reactions[burst.emoji] ?? 0) + 1,
  }
  const slideReactions = {
    ...state.slideReactions,
    [burst.slide]: (state.slideReactions[burst.slide] ?? 0) + 1,
  }
  const recent = pruneRecentReactions([...state.recent, burst], now)
  return {
    ...state,
    reactions,
    slideReactions,
    recent,
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function parseLiveSlideBody(
  body: unknown,
  maxSlides = 200,
): ParseResult<{ index: number, click: number }> {
  if (!isRecord(body))
    return { _tag: 'Err', message: 'Expected a JSON object.' }
  const index = Number(body.index)
  const click = Number(body.click ?? 0)
  if (!Number.isInteger(index) || index < 1 || index > maxSlides)
    return { _tag: 'Err', message: `index must be an integer between 1 and ${maxSlides}.` }
  if (!Number.isInteger(click) || click < 0 || click > 20)
    return { _tag: 'Err', message: 'click must be an integer between 0 and 20.' }
  return { _tag: 'Ok', value: { index, click } }
}

const DEVICE_ID_RE = /^[\w-]{4,64}$/

export function parseLiveReactionBody(
  body: unknown,
): ParseResult<{ emoji: ReactionId, slide: number, deviceId: string }> {
  if (!isRecord(body))
    return { _tag: 'Err', message: 'Expected a JSON object.' }
  if (typeof body.emoji !== 'string' || !(REACTION_IDS as readonly string[]).includes(body.emoji))
    return { _tag: 'Err', message: `emoji must be one of: ${REACTION_IDS.join(', ')}.` }
  const slide = Number(body.slide ?? 1)
  if (!Number.isInteger(slide) || slide < 1 || slide > 200)
    return { _tag: 'Err', message: 'slide must be a positive integer.' }
  const deviceId = typeof body.deviceId === 'string' && DEVICE_ID_RE.test(body.deviceId)
    ? body.deviceId
    : 'anon'
  return { _tag: 'Ok', value: { emoji: body.emoji as ReactionId, slide, deviceId } }
}

export function formatShortHost(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '')
}

export interface CompanionLink {
  label: string
  detail: string
  href: string
  icon?: string
  logo?: string
  external?: boolean
  highlight?: boolean
}

export const TALK_LINKS: readonly CompanionLink[] = [
  {
    label: 'harlan-zw/pulld',
    detail: 'Open-source software factory',
    href: 'https://github.com/harlan-zw/pulld',
    icon: 'i-simple-icons-github',
    external: true,
    highlight: true,
  },
  {
    label: 'harlan-zw/harlan-agent-kit',
    detail: 'Skills, evals, hooks & factory harness',
    href: 'https://github.com/harlan-zw/harlan-agent-kit',
    icon: 'i-simple-icons-github',
    external: true,
  },
  {
    label: 'Slide deck & data',
    detail: 'github.com/harlan-zw/should-you-build-a-software-factory',
    href: 'https://github.com/harlan-zw/should-you-build-a-software-factory',
    icon: 'i-simple-icons-github',
    external: true,
  },
]

export const PROJECT_LINKS: readonly CompanionLink[] = [
  { label: 'Nuxt SEO', detail: 'nuxtseo.com', href: 'https://nuxtseo.com', logo: 'nuxt-seo.png', external: true },
  { label: 'Unhead', detail: 'unhead.unjs.io', href: 'https://unhead.unjs.io', logo: 'unhead.svg', external: true },
  { label: 'mdream', detail: 'mdream.dev', href: 'https://mdream.dev', logo: 'mdream.png', external: true },
  { label: 'gscdump', detail: 'gscdump.com', href: 'https://gscdump.com', logo: 'gscdump.svg', external: true },
  { label: 'ripide', detail: 'github.com/harlan-zw/ripide', href: 'https://github.com/harlan-zw/ripide', logo: 'ripide.svg', external: true },
  { label: 'skilld', detail: 'skilld.dev', href: 'https://skilld.dev', logo: 'skilld.svg', external: true },
]

export const SOCIAL_LINKS: readonly CompanionLink[] = [
  { label: 'GitHub', detail: '@harlan-zw', href: 'https://github.com/harlan-zw', icon: 'i-simple-icons-github', external: true },
  { label: 'X / Twitter', detail: '@harlan_zw', href: 'https://x.com/harlan_zw', icon: 'i-simple-icons-x', external: true },
  { label: 'Bluesky', detail: '@harlanzw.com', href: 'https://bsky.app/profile/harlanzw.com', icon: 'i-simple-icons-bluesky', external: true },
  { label: 'Website', detail: 'harlanzw.com', href: 'https://harlanzw.com', icon: 'i-lucide-globe', external: true },
]
