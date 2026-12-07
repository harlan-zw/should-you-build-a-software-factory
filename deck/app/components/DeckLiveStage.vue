<script setup lang="ts">
import type { useLiveDeck } from '~/composables/useLiveDeck'
import { computed, inject } from 'vue'
import { REACTION_MAP } from '#shared/live'

/**
 * Stage-wide horizontal bottom reaction stream (`pointer-events: none`).
 *
 * - Every incoming tap launches out of the bottom-right QR corner and glides smoothly leftward
 *   across the bottom margin with trailing pixel sparks, fading out cleanly without ever
 *   overlapping slide content.
 * - Escalates smoothly into a "CROWD SURGE" pill at 5+ reacts/5s and "FACTORY OVERLOAD"
 *   with streaking bottom-edge pixel cells at 12+ reacts/5s.
 */
const { variant = 'edge' } = defineProps<{
  /** `'skyline'` streams cleanly across the Title/Close bottom skyline; `'edge'` aligns to the footer band. */
  variant?: 'edge' | 'skyline'
}>()

const live = inject<ReturnType<typeof useLiveDeck> | null>('deck:live', null)

const bursts = computed(() => live?.bursts.value ?? [])
const surge = computed(() => live?.surge.value ?? { count: 0, level: 'calm' as const, dominant: null })

const dominantMeta = computed(() => (surge.value.dominant ? REACTION_MAP[surge.value.dominant] : null))
const isOverload = computed(() => surge.value.level === 'overload')
const showSurgePill = computed(() => surge.value.level === 'surge' || surge.value.level === 'overload')

function hashId(id: string): number {
  let h = 2166136261
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Deterministic vertical lane offset, travel distance, duration, and tilt per reaction. */
function streamStyle(id: string, emojiId: keyof typeof REACTION_MAP) {
  const h = hashId(id)
  const laneFrac = (h % 100) / 100
  const distFrac = ((h >>> 8) % 100) / 100
  const bobFrac = ((h >>> 16) % 100) / 100
  const rotFrac = ((h >>> 24) % 100) / 100

  const bottomOffset = Math.round(14 + laneFrac * 24)
  const travelPx = Math.round(980 + distFrac * 440)
  const bobPx = Math.round((bobFrac - 0.5) * 20)
  const rotDeg = Math.round((rotFrac - 0.5) * 18)
  const color = REACTION_MAP[emojiId]?.color ?? '#a78bfa'

  return {
    '--rx-bottom': `${bottomOffset}px`,
    '--rx-travel': `${travelPx}px`,
    '--rx-bob': `${bobPx}px`,
    '--rx-rot': `${rotDeg}deg`,
    '--rx-tone': color,
  }
}

/** Horizontal pixel-cell streaks gliding along the bottom during Factory Overload. */
const overloadCells = Array.from({ length: 16 }, (_, i) => {
  const tones = ['#a78bfa', '#f59e0b', '#34d399', '#f4f4f5', '#f472b6']
  return {
    id: i,
    style: {
      '--cy': `${10 + ((i * 19) % 58)}px`,
      '--cdist': `${900 + ((i * 137) % 620)}px`,
      '--delay': `${(i % 8) * 140}ms`,
      '--tone': tones[i % tones.length],
    },
  }
})
</script>

<template>
  <div
    class="deck-live-stage"
    :data-variant="variant"
    :data-surge="surge.level"
    aria-hidden="true"
  >
    <!-- Compact telemetry pill above the bottom-right QR during Crowd Surge / Factory Overload -->
    <Transition name="surge-pill">
      <div
        v-if="showSurgePill"
        class="surge-banner"
        :data-overload="isOverload || undefined"
        :style="dominantMeta ? { '--surge-tone': dominantMeta.color } : undefined"
      >
        <span class="surge-cells" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span v-if="dominantMeta" class="surge-emoji">{{ dominantMeta.emoji }}</span>
        <span class="surge-label">{{ isOverload ? 'FACTORY OVERLOAD' : 'CROWD SURGE' }}</span>
        <span class="surge-count">×{{ surge.count }}</span>
      </div>
    </Transition>

    <!-- Bottom horizontal runway: emojis glide smoothly right-to-left and fade out -->
    <div class="runway">
      <div v-if="isOverload" class="overload-stream">
        <i v-for="cell in overloadCells" :key="cell.id" class="px-cell" :style="cell.style" />
      </div>

      <div
        v-for="burst in bursts"
        :key="burst.id"
        class="stream-node"
        :style="streamStyle(burst.id, burst.emoji)"
      >
        <span class="trail t1" />
        <span class="trail t2" />
        <span class="stream-glyph">{{ REACTION_MAP[burst.emoji]?.emoji }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.deck-live-stage {
  position: absolute;
  inset: 0;
  z-index: 7;
  overflow: hidden;
  pointer-events: none;
}

/* Horizontal bottom runway kept strictly below `.deck-body` so slide content is never obscured. */
.runway {
  position: absolute;
  right: 118px;
  bottom: 12px;
  left: 112px;
  height: 86px;
  overflow: hidden;
  mask-image: linear-gradient(to left, transparent 0%, #000 6%, #000 72%, transparent 100%);
  -webkit-mask-image: linear-gradient(to left, transparent 0%, #000 6%, #000 72%, transparent 100%);
}

.deck-live-stage[data-variant='skyline'] .runway {
  right: 64px;
  bottom: 18px;
  left: 64px;
}

.stream-node {
  position: absolute;
  right: 0;
  bottom: var(--rx-bottom, 20px);
  display: inline-flex;
  align-items: center;
  will-change: transform, opacity;
  animation: stream-glide 3.4s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
}

.stream-glyph {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border: 1px solid color-mix(in oklab, var(--rx-tone, var(--deck-factory)) 44%, transparent);
  border-radius: 50%;
  background: color-mix(in oklab, var(--ui-bg) 82%, transparent);
  box-shadow:
    0 6px 18px rgb(0 0 0 / 0.5),
    0 0 20px color-mix(in oklab, var(--rx-tone, var(--deck-factory)) 36%, transparent);
  font-size: 34px;
  line-height: 1;
}

.deck-live-stage[data-surge='surge'] .stream-glyph {
  width: 64px;
  height: 64px;
  font-size: 40px;
}

.deck-live-stage[data-surge='overload'] .stream-glyph {
  width: 70px;
  height: 70px;
  border-width: 2px;
  font-size: 44px;
  box-shadow:
    0 8px 24px rgb(0 0 0 / 0.55),
    0 0 32px color-mix(in oklab, var(--rx-tone, var(--deck-human)) 55%, transparent);
}

/* Trailing factory pixel-sparks drifting behind each gliding reaction */
.trail {
  position: absolute;
  left: 100%;
  width: 7px;
  height: 7px;
  background: var(--rx-tone, var(--deck-factory));
  box-shadow: 0 0 8px var(--rx-tone, var(--deck-factory));
  opacity: 0.72;
}

.trail.t1 {
  margin-left: 8px;
  transform: translateY(-6px);
}

.trail.t2 {
  width: 5px;
  height: 5px;
  margin-left: 20px;
  background: var(--deck-human);
  opacity: 0.45;
  transform: translateY(7px);
}

/* Surge / Factory Overload telemetry banner seated cleanly above the corner QR */
.surge-banner {
  position: absolute;
  right: 22px;
  bottom: 122px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 16px;
  border: 1px solid color-mix(in oklab, var(--surge-tone, var(--deck-factory)) 65%, transparent);
  border-radius: 12px;
  background: color-mix(in oklab, var(--ui-bg) 90%, transparent);
  box-shadow:
    0 10px 28px rgb(0 0 0 / 0.55),
    0 0 26px color-mix(in oklab, var(--surge-tone, var(--deck-factory)) 28%, transparent);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1;
}

.deck-live-stage[data-variant='skyline'] .surge-banner {
  right: 64px;
  bottom: 112px;
}

.surge-banner[data-overload] {
  border-color: var(--deck-human);
  box-shadow:
    0 12px 34px rgb(0 0 0 / 0.6),
    0 0 40px color-mix(in oklab, var(--deck-human) 42%, transparent);
  animation: surge-thump 0.7s ease-in-out infinite alternate;
}

.surge-cells {
  display: inline-flex;
  gap: 3px;
}

.surge-cells i {
  display: block;
  width: 6px;
  height: 6px;
  background: var(--surge-tone, var(--deck-factory));
}

.surge-banner[data-overload] .surge-cells i:nth-child(2) {
  background: var(--deck-human);
}

.surge-emoji {
  font-size: 22px;
  line-height: 1;
}

.surge-count {
  padding: 4px 8px;
  border-radius: 6px;
  background: color-mix(in oklab, var(--surge-tone, var(--deck-factory)) 22%, transparent);
  color: var(--ui-text-highlighted);
  font-variant-numeric: tabular-nums;
}

/* Horizontal bottom-edge pixel streaks during Factory Overload */
.overload-stream {
  position: absolute;
  inset: 0;
}

.px-cell {
  position: absolute;
  right: 0;
  bottom: var(--cy);
  display: block;
  width: 9px;
  height: 9px;
  background: var(--tone);
  box-shadow: 0 0 10px var(--tone);
  animation: pixel-streak 1.8s linear var(--delay) infinite;
}

@keyframes stream-glide {
  0% {
    opacity: 0;
    transform: translate3d(40px, 0, 0) scale(0.55) rotate(0deg);
  }
  10% {
    opacity: 1;
    transform: translate3d(-48px, calc(var(--rx-bob) * 0.5), 0) scale(1.1) rotate(calc(var(--rx-rot) * -0.5));
  }
  35% {
    opacity: 1;
    transform: translate3d(calc(var(--rx-travel) * -0.35), calc(var(--rx-bob) * -0.7), 0) scale(1) rotate(calc(var(--rx-rot) * 0.5));
  }
  75% {
    opacity: 0.9;
    transform: translate3d(calc(var(--rx-travel) * -0.78), calc(var(--rx-bob) * 0.8), 0) scale(0.96) rotate(var(--rx-rot));
  }
  100% {
    opacity: 0;
    transform: translate3d(calc(var(--rx-travel) * -1), 0, 0) scale(0.8) rotate(calc(var(--rx-rot) * 1.2));
  }
}

@keyframes pixel-streak {
  0% {
    opacity: 0;
    transform: translate3d(20px, 0, 0) scale(0.6);
  }
  12% {
    opacity: 0.9;
  }
  82% {
    opacity: 0.6;
  }
  100% {
    opacity: 0;
    transform: translate3d(calc(var(--cdist) * -1), 0, 0) scale(0.4);
  }
}

@keyframes surge-thump {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.04);
  }
}

.surge-pill-enter-active,
.surge-pill-leave-active {
  transition: opacity 0.25s var(--deck-ease), transform 0.25s var(--deck-ease);
}

.surge-pill-enter-from,
.surge-pill-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.94);
}

@media (prefers-reduced-motion: reduce) {
  .stream-node,
  .px-cell,
  .surge-banner {
    animation: none;
  }
  .overload-stream {
    display: none;
  }
}
</style>
