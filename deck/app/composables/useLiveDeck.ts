import type { CrowdSurge, LiveReactionBurst, LiveState, LiveWsEvent, ReactionId } from '#shared/live'
import { useIntervalFn, useLocalStorage, useSessionStorage } from '@vueuse/core'
import { useRoute } from 'nuxt/app'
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
 * Real-time connection to the Cloudflare Durable Object live hub (`/_ws` + HTTP fallback).
 *
 * - Receives live presenter slide position, viewer count, and audience reaction bursts.
 * - Broadcasts slide changes when the window is in host/presenter mode (`?host=1`, `?roomKey=...`,
 *   `/presenter/:slide`, or localhost dev).
 * - Deduplicates bursts so animations fire exactly once whether received over WebSocket or poll.
 */
export function useLiveDeck(options: { mode?: 'stage' | 'presenter' | 'viewer' } = {}) {
  const mode = options.mode ?? 'viewer'
  const route = useRoute()

  const deviceId = useLocalStorage('deckLiveDeviceId', newDeviceId)
  const roomKey = useSessionStorage('roomKey', '')
  const hostFlag = useSessionStorage('deckHost', '')

  const state = shallowRef<LiveState>(createInitialLiveState())
  const connected = ref(false)
  const bursts = ref<LiveReactionBurst[]>([])
  const surgeBursts = ref<LiveReactionBurst[]>([])
  const surgeClock = ref(Date.now())
  const lastPulseAt = ref(0)
  const pulsing = ref(false)
  let pulseTimer: ReturnType<typeof setTimeout> | null = null

  const surge = computed<CrowdSurge>(() => computeCrowdSurge(surgeBursts.value, surgeClock.value))

  const seenBurstIds = new Set<string>()
  let socket: WebSocket | null = null
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null
  let reconnectDelay = 1000
  let closed = false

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
    surgeClock.value = now
    lastPulseAt.value = now
    pulsing.value = true
    if (pulseTimer)
      clearTimeout(pulseTimer)
    pulseTimer = setTimeout(() => {
      pulsing.value = false
    }, 950)

    bursts.value = [...bursts.value.slice(-32), burst]
    const cutoff = now - SURGE_WINDOW_MS
    surgeBursts.value = [...surgeBursts.value.filter(item => item.at >= cutoff), { ...burst, at: now }].slice(-48)

    setTimeout(() => {
      bursts.value = bursts.value.filter(item => item.id !== burst.id)
    }, 3400)
    setTimeout(() => {
      const nextNow = Date.now()
      surgeClock.value = nextNow
      surgeBursts.value = surgeBursts.value.filter(item => item.at >= nextNow - SURGE_WINDOW_MS)
    }, SURGE_WINDOW_MS + 150)
  }

  function applyState(next: LiveState, emitRecent = false) {
    state.value = next
    if (emitRecent) {
      const cutoff = Date.now() - 4500
      for (const item of next.recent) {
        if (item.at >= cutoff)
          ingestBurst(item)
      }
    }
  }

  async function fetchState(emitRecent = true) {
    try {
      const next = await $fetch<LiveState>('/api/live')
      applyState(next, emitRecent)
    }
    catch {
      // Transient offline / Wi-Fi hiccup; next poll or WS reconnect recovers.
    }
  }

  function connectWs() {
    if (!import.meta.client || closed)
      return
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const url = `${protocol}//${window.location.host}/_ws`
    try {
      socket = new WebSocket(url)
    }
    catch {
      scheduleReconnect()
      return
    }

    socket.addEventListener('open', () => {
      connected.value = true
      reconnectDelay = 1000
    })

    socket.addEventListener('message', (event) => {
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

    socket.addEventListener('close', () => {
      connected.value = false
      socket = null
      if (!closed)
        scheduleReconnect()
    })

    socket.addEventListener('error', () => {
      socket?.close()
    })
  }

  function scheduleReconnect() {
    if (closed || reconnectTimer)
      return
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null
      connectWs()
    }, reconnectDelay)
    reconnectDelay = Math.min(reconnectDelay * 1.8, 10_000)
  }

  async function broadcastSlide(index: number, click: number) {
    if (!import.meta.client || !isHost.value)
      return
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({
        _tag: 'slide',
        index,
        click,
        roomKey: roomKey.value || undefined,
      }))
      return
    }
    try {
      const next = await $fetch<LiveState>('/api/live/slide', {
        method: 'POST',
        body: { index, click },
        headers: roomKey.value ? { 'x-room-key': roomKey.value } : {},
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
    try {
      const next = await $fetch<LiveState>('/api/live/reset', {
        method: 'POST',
        headers: roomKey.value ? { 'x-room-key': roomKey.value } : {},
      })
      bursts.value = []
      surgeBursts.value = []
      applyState(next, false)
    }
    catch {
      // Unauthorized or offline; ignore.
    }
  }

  async function sendReaction(emoji: ReactionId, slide: number) {
    if (!import.meta.client)
      return

    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ _tag: 'react', emoji, slide, deviceId: deviceId.value }))
      return
    }

    // Optimistic local burst when falling back to HTTP (conference Wi-Fi blocking WS).
    const optimisticId = `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
    ingestBurst({ id: optimisticId, emoji, slide, at: Date.now() })
    try {
      const res = await $fetch<{ accepted: boolean, burst?: LiveReactionBurst, state: LiveState }>('/api/live/react', {
        method: 'POST',
        body: { emoji, slide, deviceId: deviceId.value },
      })
      if (res.burst)
        seenBurstIds.add(res.burst.id)
      applyState(res.state, false)
    }
    catch {
      // Ignore network hiccup on reaction tap.
    }
  }

  // Fallback poll when WebSockets are blocked by conference Wi-Fi, plus keepalive ping.
  const { resume: startPoll, pause: stopPoll } = useIntervalFn(() => {
    if (!connected.value)
      void fetchState(true)
  }, 2500, { immediate: false })

  const { resume: startHeartbeat, pause: stopHeartbeat } = useIntervalFn(() => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      try {
        socket.send(JSON.stringify({ _tag: 'ping' }))
      }
      catch {
        socket.close()
      }
    }
  }, 20_000, { immediate: false })

  function onVisibilityChange() {
    if (document.visibilityState !== 'visible')
      return
    void fetchState(false)
    if (!socket || socket.readyState !== WebSocket.OPEN)
      connectWs()
  }

  onMounted(() => {
    if (typeof route.query.roomKey === 'string' && route.query.roomKey)
      roomKey.value = route.query.roomKey
    if (route.query.host === '1' || route.query.host === 'true')
      hostFlag.value = '1'

    void fetchState(false)
    connectWs()
    startPoll()
    startHeartbeat()
    document.addEventListener('visibilitychange', onVisibilityChange)
  })

  onBeforeUnmount(() => {
    closed = true
    stopPoll()
    stopHeartbeat()
    if (import.meta.client)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    if (reconnectTimer)
      clearTimeout(reconnectTimer)
    if (pulseTimer)
      clearTimeout(pulseTimer)
    socket?.close()
  })

  return {
    state,
    connected,
    bursts,
    surge,
    pulsing,
    lastPulseAt,
    isHost,
    sendReaction,
    broadcastSlide,
    resetReactions,
    fetchState,
  }
}
