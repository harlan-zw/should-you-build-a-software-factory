<script setup lang="ts">
import type { ReactionId } from '#shared/live'
import { useHead } from 'nuxt/app'
import { computed, ref, watch } from 'vue'
import { slides } from '#deck/manifest'
import { slides as slideLoaders } from '#deck/slides'
import { PROJECT_LINKS, REACTION_MAP, REACTIONS, SOCIAL_LINKS, TALK_LINKS } from '#shared/live'
import { useLiveDeck } from '~/composables/useLiveDeck'

/**
 * Mobile-first audience companion & live synced slide deck (`/live`).
 *
 * - Syncs automatically to Harlan's live slide on stage until the viewer manually taps/swipes.
 * - One-tap "Sync to live" snaps back to Harlan's current slide at any time.
 * - Sticky bottom thumb dock fires live reaction bursts streaming across the main stage.
 * - Curated Linktree below the fold for pulld, harlan-agent-kit, projects, and socials.
 */
useHead({
  title: 'Live · Should You Build a Software Factory?',
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
  ],
})

const total = slides.length
const live = useLiveDeck({ mode: 'viewer' })

const synced = ref(true)
const manualIndex = ref(1)
const manualClick = ref(0)
const tappedEmoji = ref<ReactionId | null>(null)
const comboCount = ref(0)
const comboEmoji = ref<ReactionId | null>(null)
const sentOnce = ref(false)
const thumbPops = ref<{ id: number, emoji: ReactionId, dx: number }[]>([])
let comboTimer: ReturnType<typeof setTimeout> | null = null
let popSeq = 0

const liveIndex = computed(() => Math.min(Math.max(live.state.value.position.index, 1), total))
const liveClick = computed(() => live.state.value.position.click)

const activeIndex = computed(() => (synced.value ? liveIndex.value : manualIndex.value))
const activeClick = computed(() => (synced.value ? liveClick.value : manualClick.value))
const activeMeta = computed(() => slides[activeIndex.value - 1] ?? slides[0]!)
const slideReacts = computed(() => live.state.value.slideReactions[activeIndex.value] ?? 0)
const surge = computed(() => live.surge.value)

const outOfSync = computed(() => !synced.value && (manualIndex.value !== liveIndex.value || manualClick.value !== liveClick.value))

function burstDriftX(id: string): number {
  let hash = 0
  for (let i = 0; i < id.length; i++)
    hash = (hash * 31 + id.charCodeAt(i)) % 61
  return hash - 30
}

watch([liveIndex, liveClick], ([idx, clk]) => {
  if (synced.value) {
    manualIndex.value = idx
    manualClick.value = clk
  }
}, { immediate: true })

// Preload current + adjacent slide chunks so mobile taps feel instant.
watch(activeIndex, (idx) => {
  if (!import.meta.client)
    return
  for (const offset of [0, 1, -1]) {
    const entry = slideLoaders[idx - 1 + offset]
    if (entry)
      void entry.component()
  }
}, { immediate: true })

function breakSync() {
  if (synced.value) {
    manualIndex.value = liveIndex.value
    manualClick.value = liveClick.value
    synced.value = false
  }
}

function goNext() {
  breakSync()
  const meta = slides[manualIndex.value - 1]!
  if (manualClick.value < meta.clicks) {
    manualClick.value += 1
  }
  else if (manualIndex.value < total) {
    manualIndex.value += 1
    manualClick.value = 0
  }
}

function goPrev() {
  breakSync()
  if (manualClick.value > 0) {
    manualClick.value -= 1
  }
  else if (manualIndex.value > 1) {
    manualIndex.value -= 1
    manualClick.value = slides[manualIndex.value - 1]!.clicks
  }
}

function resync() {
  synced.value = true
  manualIndex.value = liveIndex.value
  manualClick.value = liveClick.value
}

/** Tap right 72% of slide to advance, left 28% to go back. */
function onSlideTap(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el)
    return
  const rect = el.getBoundingClientRect()
  const relX = (e.clientX - rect.left) / rect.width
  if (relX < 0.28)
    goPrev()
  else
    goNext()
}

let touchStartX = 0
let touchStartY = 0
function onTouchStart(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!t)
    return
  touchStartX = t.clientX
  touchStartY = t.clientY
}
function onTouchEnd(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!t)
    return
  const dx = t.clientX - touchStartX
  const dy = t.clientY - touchStartY
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx < 0)
      goNext()
    else
      goPrev()
  }
}

function react(id: ReactionId) {
  sentOnce.value = true
  tappedEmoji.value = id
  setTimeout(() => {
    if (tappedEmoji.value === id)
      tappedEmoji.value = null
  }, 220)

  // Personal combo streak for rapid-fire fun
  comboCount.value = comboEmoji.value === id ? comboCount.value + 1 : 1
  comboEmoji.value = id
  if (comboTimer)
    clearTimeout(comboTimer)
  comboTimer = setTimeout(() => {
    comboCount.value = 0
    comboEmoji.value = null
  }, 1900)

  // Instant 0ms local thumb pop so every tap feels electric
  const popId = ++popSeq
  const dx = ((popId * 23) % 36) - 18
  thumbPops.value = [...thumbPops.value.slice(-10), { id: popId, emoji: id, dx }]
  setTimeout(() => {
    thumbPops.value = thumbPops.value.filter(p => p.id !== popId)
  }, 820)

  // Gentle haptic tap on supported mobile devices
  if (import.meta.client && 'vibrate' in navigator) {
    try {
      navigator.vibrate(comboCount.value >= 5 ? [12, 18, 12] : 10)
    }
    catch {
      // Ignore restricted vibrate contexts.
    }
  }

  void live.sendReaction(id, activeIndex.value)
}

const fullScreenHref = computed(() => {
  const base = `/${activeIndex.value}`
  const params = new URLSearchParams()
  if (activeClick.value > 0)
    params.set('c', String(activeClick.value))
  if (synced.value)
    params.set('live', '1')
  const qs = params.toString()
  return qs ? `${base}?${qs}` : base
})
</script>

<template>
  <div class="companion">
    <div class="shell">
      <!-- Speaker & live status header -->
      <header class="top">
        <div class="who">
          <img src="/harlan.png" alt="Harlan Wilton" width="44" height="44" class="avatar">
          <div class="who-text">
            <h1>Should You Build a Software Factory?</h1>
            <p>Harlan Wilton · AI Engineer Sydney</p>
          </div>
        </div>

        <button
          v-if="outOfSync"
          type="button"
          class="sync-btn"
          @click="resync"
        >
          <span class="pulse-dot" aria-hidden="true" />
          Sync to live · #{{ liveIndex }}
        </button>
        <span v-else class="live-pill" :data-ws="live.connected.value || undefined">
          <span class="pulse-dot" aria-hidden="true" />
          <span>Live · {{ activeIndex }} / {{ total }}</span>
          <span v-if="live.state.value.viewers > 1" class="viewers">· {{ live.state.value.viewers }}</span>
        </span>
      </header>

      <!-- Embedded live synced 16:9 slide stage with tap + swipe -->
      <section class="viewer" aria-label="Live synced slide viewer">
        <div
          class="slide-frame"
          role="button"
          tabindex="0"
          :aria-label="`Slide ${activeIndex} of ${total}: ${activeMeta.title}. Tap right side for next slide, left side for previous.`"
          @click="onSlideTap"
          @keydown.right.prevent="goNext"
          @keydown.left.prevent="goPrev"
          @keydown.space.prevent="goNext"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <ClientOnly>
            <DeckStage>
              <DeckSlide :meta="activeMeta" :click="activeClick" :footer="false" />
            </DeckStage>
            <template #fallback>
              <div class="slide-skeleton">
                <span>{{ activeMeta.title }}</span>
              </div>
            </template>
          </ClientOnly>
          <span class="tap-hint" aria-hidden="true">tap or swipe</span>
          <!-- Real-time room reactions mirrored right onto the phone's slide preview -->
          <div v-if="live.bursts.value.length" class="mini-bursts" aria-hidden="true">
            <span
              v-for="burst in live.bursts.value.slice(-14)"
              :key="burst.id"
              class="mini-burst"
              :style="{ '--dx': `${burstDriftX(burst.id)}px` }"
            >
              {{ REACTION_MAP[burst.emoji]?.emoji }}
            </span>
          </div>
          <span
            v-if="surge.level === 'surge' || surge.level === 'overload'"
            class="slide-surge-chip"
            :data-overload="surge.level === 'overload' || undefined"
            aria-hidden="true"
          >
            {{ surge.level === 'overload' ? '⚡ OVERLOAD' : '🔥 SURGE' }} ×{{ surge.count }}
          </span>
        </div>

        <div class="controls">
          <button
            type="button"
            class="ctrl-btn"
            :disabled="activeIndex === 1 && activeClick === 0"
            aria-label="Previous slide"
            @click="goPrev"
          >
            <UIcon name="i-lucide-chevron-left" class="ctrl-ico" />
            <span>Prev</span>
          </button>

          <div class="ctrl-mid">
            <span class="slide-pos">{{ activeIndex }} / {{ total }}</span>
            <span class="slide-name">{{ activeMeta.title }}</span>
          </div>

          <button
            type="button"
            class="ctrl-btn"
            :disabled="activeIndex === total && activeClick >= activeMeta.clicks"
            aria-label="Next slide"
            @click="goNext"
          >
            <span>Next</span>
            <UIcon name="i-lucide-chevron-right" class="ctrl-ico" />
          </button>
        </div>

        <div class="sub-actions">
          <NuxtLink :to="fullScreenHref" class="sub-link">
            <UIcon name="i-lucide-maximize-2" class="sub-ico" />
            Full-screen slides
          </NuxtLink>
          <NuxtLink to="/overview" class="sub-link">
            <UIcon name="i-lucide-layout-grid" class="sub-ico" />
            All {{ total }} slides
          </NuxtLink>
          <button
            v-if="!synced"
            type="button"
            class="sub-link accent"
            @click="resync"
          >
            <UIcon name="i-lucide-radio" class="sub-ico" />
            Follow Harlan (#{{ liveIndex }})
          </button>
        </div>
      </section>

      <!-- Linktree: Talk & repos -->
      <section class="links-section" aria-label="Talk links and repositories">
        <h2>Talk &amp; code</h2>
        <ul class="link-list">
          <li v-for="link in TALK_LINKS" :key="link.href">
            <a
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="link-card"
              :data-highlight="link.highlight || undefined"
            >
              <UIcon v-if="link.icon" :name="link.icon" class="link-ico" aria-hidden="true" />
              <div class="link-copy">
                <strong>{{ link.label }}</strong>
                <span>{{ link.detail }}</span>
              </div>
              <UIcon name="i-lucide-arrow-up-right" class="ext-ico" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </section>

      <!-- Linktree: Projects -->
      <section class="links-section" aria-label="Open-source projects">
        <h2>Projects</h2>
        <ul class="project-grid">
          <li v-for="proj in PROJECT_LINKS" :key="proj.href">
            <a
              :href="proj.href"
              target="_blank"
              rel="noopener noreferrer"
              class="proj-card"
            >
              <img v-if="proj.logo" :src="`/sources/sydney/${proj.logo}`" alt="" width="24" height="24" class="proj-logo">
              <div class="proj-copy">
                <strong>{{ proj.label }}</strong>
                <span>{{ proj.detail }}</span>
              </div>
            </a>
          </li>
        </ul>
      </section>

      <!-- Linktree: Socials -->
      <section class="links-section" aria-label="Social links">
        <h2>Connect</h2>
        <ul class="social-grid">
          <li v-for="social in SOCIAL_LINKS" :key="social.href">
            <a
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="social-card"
            >
              <UIcon v-if="social.icon" :name="social.icon" class="social-ico" aria-hidden="true" />
              <div>
                <strong>{{ social.label }}</strong>
                <span>{{ social.detail }}</span>
              </div>
            </a>
          </li>
        </ul>
      </section>
    </div>

    <!-- Always-reachable sticky thumb reaction dock -->
    <aside
      class="react-dock"
      :data-surge="surge.level !== 'calm' ? surge.level : undefined"
      aria-label="Send a live reaction to the main screen"
    >
      <div class="dock-inner">
        <div class="dock-status">
          <span v-if="comboCount >= 2 && comboEmoji" class="dock-prompt combo">
            <span>{{ REACTION_MAP[comboEmoji]?.emoji }}</span>
            <strong>×{{ comboCount }} combo</strong>
            <span class="dock-live-tag">· live on stage ↑</span>
          </span>
          <span v-else-if="surge.level === 'overload'" class="dock-prompt overload">
            ⚡ Factory overload ×{{ surge.count }} — tap to pile on!
          </span>
          <span v-else-if="surge.level === 'surge'" class="dock-prompt surge">
            🔥 Crowd surge ×{{ surge.count }} — join in!
          </span>
          <span v-else-if="sentOnce" class="dock-prompt sent">
            <span class="sent-dot" aria-hidden="true" />
            Live on the big screen ↑
          </span>
          <span v-else class="dock-prompt">
            Tap to react live on the big screen ↑
          </span>

          <span class="dock-meta">
            <template v-if="slideReacts > 0">
              {{ slideReacts }} on #{{ activeIndex }}
            </template>
            <template v-else-if="live.state.value.viewers > 0">
              {{ live.state.value.viewers }} live
            </template>
          </span>
        </div>

        <div class="react-row">
          <button
            v-for="item in REACTIONS"
            :key="item.id"
            type="button"
            class="react-btn"
            :style="{ '--rx-tone': item.color }"
            :data-pop="tappedEmoji === item.id || undefined"
            :aria-label="`React with ${item.label}`"
            @click="react(item.id)"
          >
            <span class="thumb-pops" aria-hidden="true">
              <span
                v-for="pop in thumbPops.filter(p => p.emoji === item.id)"
                :key="pop.id"
                class="thumb-pop"
                :style="{ '--dx': `${pop.dx}px` }"
              >
                {{ item.emoji }}
              </span>
            </span>
            <span class="react-emoji" aria-hidden="true">{{ item.emoji }}</span>
            <span class="react-count">{{ live.state.value.reactions[item.id] || 0 }}</span>
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.companion {
  height: 100dvh;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  background: var(--ui-bg);
  color: var(--ui-text);
  font-family: var(--font-sans);
  padding: max(16px, env(safe-area-inset-top)) 16px calc(152px + env(safe-area-inset-bottom));
}

.shell {
  display: grid;
  gap: 24px;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

.top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.who {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.avatar {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: var(--elevation-flat);
}

.who-text h1 {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 680;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.who-text p {
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 1.3;
}

.live-pill,
.sync-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 999px;
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.sync-btn {
  border-color: color-mix(in oklab, var(--deck-factory) 65%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-factory) 14%, var(--ui-bg-elevated));
  color: var(--deck-factory-ink);
  cursor: pointer;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--deck-pass);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--deck-pass) 25%, transparent);
}

.sync-btn .pulse-dot {
  background: var(--deck-factory);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--deck-factory) 28%, transparent);
}

.viewers {
  color: var(--ui-text-muted);
}

/* Embedded slide viewer */
.viewer {
  display: grid;
  gap: 10px;
}

.slide-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--ui-border-accented);
  border-radius: 14px;
  background: var(--ui-bg);
  box-shadow: var(--elevation-flat);
  cursor: pointer;
  touch-action: pan-y;
  user-select: none;
}

.slide-skeleton {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: 20px;
  color: var(--ui-text-muted);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 600;
  text-align: center;
}

.tap-hint {
  position: absolute;
  bottom: 8px;
  left: 10px;
  padding: 2px 8px;
  border-radius: 6px;
  background: color-mix(in oklab, var(--ui-bg) 78%, transparent);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 10px;
  pointer-events: none;
}

.mini-bursts {
  position: absolute;
  right: 8px;
  bottom: 4px;
  left: 8px;
  height: 36px;
  overflow: hidden;
  pointer-events: none;
  mask-image: linear-gradient(to left, transparent 0%, #000 10%, #000 72%, transparent 100%);
  -webkit-mask-image: linear-gradient(to left, transparent 0%, #000 10%, #000 72%, transparent 100%);
}

.mini-burst {
  position: absolute;
  right: 0;
  bottom: 4px;
  font-size: 20px;
  line-height: 1;
  filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.65));
  animation: mini-scroll 2.1s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
}

.slide-surge-chip {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 3px 8px;
  border: 1px solid color-mix(in oklab, var(--deck-factory) 65%, transparent);
  border-radius: 999px;
  background: color-mix(in oklab, var(--ui-bg) 88%, transparent);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  pointer-events: none;
}

.slide-surge-chip[data-overload] {
  border-color: var(--deck-human);
  color: var(--deck-human);
}

@keyframes mini-scroll {
  0% {
    opacity: 0;
    transform: translate(16px, 0) scale(0.7);
  }
  14% {
    opacity: 1;
    transform: translate(-18px, calc(var(--dx, 0px) * 0.12)) scale(1.08);
  }
  78% {
    opacity: 0.9;
    transform: translate(-220px, calc(var(--dx, 0px) * -0.1)) scale(0.95);
  }
  100% {
    opacity: 0;
    transform: translate(-300px, 0) scale(0.8);
  }
}

.controls {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
}

.ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 10px 14px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 10px;
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.ctrl-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.ctrl-ico {
  width: 16px;
  height: 16px;
}

.ctrl-mid {
  display: grid;
  justify-items: center;
  min-width: 0;
  text-align: center;
}

.slide-pos {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}

.slide-name {
  max-width: 100%;
  overflow: hidden;
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sub-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.sub-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border: 1px solid var(--ui-border);
  border-radius: 8px;
  background: transparent;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 12px;
  text-decoration: none;
  cursor: pointer;
}

.sub-link.accent {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
  color: var(--deck-factory);
}

.sub-ico {
  width: 14px;
  height: 14px;
}

/* Linktree sections */
.links-section {
  display: grid;
  gap: 10px;
}

h2 {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* Sticky bottom thumb reaction dock */
.react-dock {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  padding: 10px 12px calc(10px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--ui-border-accented);
  background: color-mix(in oklab, var(--ui-bg) 88%, transparent);
  backdrop-filter: blur(16px);
  box-shadow: 0 -10px 32px rgb(0 0 0 / 0.45);
  transition: border-color 0.2s var(--deck-ease);
}

.react-dock[data-surge='surge'] {
  border-top-color: color-mix(in oklab, var(--deck-factory) 75%, transparent);
}

.react-dock[data-surge='overload'] {
  border-top-color: var(--deck-human);
}

.dock-inner {
  display: grid;
  gap: 8px;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

.dock-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 18px;
  padding: 0 2px;
  font-family: var(--font-mono);
  font-size: 11px;
}

.dock-prompt {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ui-text-toned);
}

.dock-prompt.combo strong {
  color: var(--ui-text-highlighted);
}

.dock-live-tag {
  color: var(--deck-factory);
}

.dock-prompt.surge {
  color: var(--deck-factory-ink);
  font-weight: 600;
}

.dock-prompt.overload {
  color: var(--deck-human);
  font-weight: 700;
}

.dock-prompt.sent {
  color: var(--deck-pass);
}

.sent-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--deck-pass);
}

.dock-meta {
  color: var(--ui-text-dimmed);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.react-row {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;
}

.react-btn {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 3px;
  padding: 10px 2px 8px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 14px;
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  transition: transform 110ms var(--deck-ease), border-color 140ms var(--deck-ease), background 140ms var(--deck-ease);
}

.react-btn:active,
.react-btn[data-pop] {
  transform: scale(0.9);
  border-color: var(--rx-tone, var(--deck-factory));
  background: color-mix(in oklab, var(--rx-tone, var(--deck-factory)) 18%, var(--ui-bg-elevated));
}

.react-emoji {
  font-size: 26px;
  line-height: 1;
}

.react-count {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.thumb-pops {
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
}

.thumb-pop {
  position: absolute;
  top: -6px;
  left: 50%;
  margin-left: -13px;
  font-size: 26px;
  line-height: 1;
  animation: thumb-launch 780ms cubic-bezier(0.18, 0.85, 0.32, 1) forwards;
}

@keyframes thumb-launch {
  0% {
    opacity: 0.95;
    transform: translate3d(0, 0, 0) scale(0.85);
  }
  25% {
    opacity: 1;
    transform: translate3d(calc(var(--dx, 0px) * 0.4), -34px, 0) scale(1.25);
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--dx, 0px), -96px, 0) scale(0.85);
  }
}

/* Linktree lists */
.link-list {
  display: grid;
  gap: 8px;
}

.link-card {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) 16px;
  align-items: center;
  gap: 12px;
  padding: 13px 15px;
  border: 1px solid var(--ui-border);
  border-radius: 12px;
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
  text-decoration: none;
  box-shadow: var(--elevation-flat);
}

.link-card[data-highlight] {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-factory) 10%, var(--ui-bg-elevated));
}

.link-ico {
  width: 22px;
  height: 22px;
  color: var(--ui-text-highlighted);
}

.link-copy {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.link-copy strong {
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 620;
  line-height: 1.2;
}

.link-copy span {
  overflow: hidden;
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ext-ico {
  width: 16px;
  height: 16px;
  color: var(--ui-text-dimmed);
}

.project-grid,
.social-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.proj-card,
.social-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  border: 1px solid var(--ui-border);
  border-radius: 12px;
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
  text-decoration: none;
}

.proj-logo {
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 5px;
  object-fit: contain;
}

.social-ico {
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--ui-text-toned);
}

.proj-copy,
.social-card > div {
  display: grid;
  min-width: 0;
}

.proj-copy strong,
.social-card strong {
  font-size: 14px;
  font-weight: 620;
  line-height: 1.2;
}

.proj-copy span,
.social-card span {
  overflow: hidden;
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
