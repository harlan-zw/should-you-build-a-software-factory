<script setup lang="ts">
import type { ReactionId } from '#shared/live'
import { useRoute } from 'nuxt/app'
import { computed, provide, ref, watch } from 'vue'
import { REACTIONS } from '#shared/live'
import { useDeck } from '~/composables/useDeck'
import { useDeckKeys } from '~/composables/useDeckKeys'
import { useLiveDeck } from '~/composables/useLiveDeck'

const quickReacts = REACTIONS.slice(0, 4)

const route = useRoute()
const deck = useDeck('stage')
const live = useLiveDeck({ mode: 'stage' })
provide('deck:live', live)

/**
 * Viewers opening `/:slide?live=1` (or from `/live`) follow Harlan's live slide
 * until they manually tap, swipe, or press a key to explore on their own.
 */
const synced = ref(route.query.live === '1' || route.query.live === 'true')

const livePos = computed(() => live.state.value.position)
const outOfSync = computed(() =>
  !live.isHost.value
  && !synced.value
  && (livePos.value.index !== deck.position.value.index || livePos.value.click !== deck.position.value.click),
)

function manualForward() {
  if (!live.isHost.value)
    synced.value = false
  return deck.forward()
}

function manualBack() {
  if (!live.isHost.value)
    synced.value = false
  return deck.back()
}

useDeckKeys({
  forward: manualForward,
  back: manualBack,
  position: deck.position,
})
deck.normalize()

// Host broadcasts every slide/click change (and initial slide once host mode activates).
watch([deck.position, live.isHost], ([pos, host]) => {
  if (host)
    void live.broadcastSlide(pos.index, pos.click)
}, { immediate: true })

// Synced audience viewers follow incoming live slide updates automatically.
watch(livePos, (pos) => {
  if (live.isHost.value || !synced.value)
    return
  if (pos.index === deck.position.value.index && pos.click === deck.position.value.click)
    return
  void deck.goto({ index: pos.index, click: pos.click }, false)
})

function resync() {
  synced.value = true
  void deck.goto({ index: livePos.value.index, click: livePos.value.click }, false)
}

function quickReact(id: ReactionId) {
  void live.sendReaction(id, deck.position.value.index)
}

/** Mobile/tablet tap navigation: ignore links, buttons, code blocks, and touch bar. */
function isInteractive(target: EventTarget | null) {
  const el = target as HTMLElement | null
  return Boolean(el?.closest('a, button, input, textarea, [contenteditable], .deck-terminal, .deck-code, .mobile-bar, .deck-live-corner'))
}

function onStageClick(e: MouseEvent) {
  if (isInteractive(e.target))
    return
  // Only trigger tap-to-advance on touch/compact viewports so desktop stage clicks stay calm.
  if (window.innerWidth > 960 && !window.matchMedia('(pointer: coarse)').matches)
    return
  const relX = e.clientX / window.innerWidth
  if (relX < 0.28)
    void manualBack()
  else
    void manualForward()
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
  if (isInteractive(e.target))
    return
  const t = e.changedTouches[0]
  if (!t)
    return
  const dx = t.clientX - touchStartX
  const dy = t.clientY - touchStartY
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx < 0)
      void manualForward()
    else
      void manualBack()
  }
}
</script>

<template>
  <div
    class="stage-root"
    @click="onStageClick"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <DeckStage>
      <DeckSlide :meta="deck.current.value" :click="deck.position.value.click" footer />
    </DeckStage>

    <!-- Mobile & touch controls bar (hidden on desktop projector) -->
    <nav class="mobile-bar" aria-label="Slide controls">
      <button
        type="button"
        class="m-btn"
        :disabled="deck.position.value.index === 1 && deck.position.value.click === 0"
        aria-label="Previous slide"
        @click="manualBack"
      >
        <UIcon name="i-lucide-chevron-left" class="m-ico" />
      </button>

      <span class="m-pos">{{ deck.position.value.index }} / {{ deck.total }}</span>

      <button
        type="button"
        class="m-btn"
        :disabled="deck.position.value.index === deck.total && deck.position.value.click >= deck.current.value.clicks"
        aria-label="Next slide"
        @click="manualForward"
      >
        <UIcon name="i-lucide-chevron-right" class="m-ico" />
      </button>

      <span class="m-reacts" aria-label="Quick live reactions">
        <button
          v-for="item in quickReacts"
          :key="item.id"
          type="button"
          class="m-rx"
          :aria-label="`React with ${item.label}`"
          @click="quickReact(item.id)"
        >
          {{ item.emoji }}
        </button>
      </span>

      <button v-if="outOfSync" type="button" class="m-pill sync" @click="resync">
        <span class="m-dot" aria-hidden="true" />
        Sync #{{ livePos.index }}
      </button>

      <NuxtLink to="/live" class="m-pill">
        Hub
      </NuxtLink>
    </nav>
  </div>
</template>

<style scoped>
.stage-root {
  position: relative;
  width: 100vw;
  height: 100dvh;
  overflow: hidden;
  background: var(--ui-bg);
}

.mobile-bar {
  position: fixed;
  right: 12px;
  bottom: max(12px, env(safe-area-inset-bottom));
  left: 12px;
  z-index: 30;
  display: none;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 14px;
  background: color-mix(in oklab, var(--ui-bg-elevated) 92%, transparent);
  backdrop-filter: blur(10px);
}

@media (max-width: 960px), (hover: none) and (pointer: coarse) {
  .mobile-bar {
    display: flex;
  }
}

.m-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
}

.m-btn:disabled {
  opacity: 0.35;
}

.m-ico {
  width: 18px;
  height: 18px;
}

.m-pos {
  min-width: 58px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.m-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 10px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.m-pill.sync {
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border));
  color: var(--deck-factory);
}

.m-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--deck-factory);
}

.m-reacts {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 4px;
  border-right: 1px solid var(--ui-border);
  border-left: 1px solid var(--ui-border);
}

.m-rx {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  font-size: 20px;
  line-height: 1;
  touch-action: manipulation;
}

.m-rx:active {
  transform: scale(0.86);
  background: color-mix(in oklab, var(--deck-factory) 20%, transparent);
}
</style>
