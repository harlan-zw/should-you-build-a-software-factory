<script setup lang="ts">
import { computed } from 'vue'

/**
 * Bespoke single-pen icon system inspired by nuxtseo.com's `UiModuleIcon` / `UiFacetGlyph`:
 * - One uniform stroke pen following `currentColor`, with optical stroke weight cuts by size.
 * - Exactly one square landing cell (the deck's `░ ▒ ▓ █` atom) that carries optional semantic
 *   owner colour: `factory` violet, `human` flat amber, `pass`/`fail` check state, or `neutral` ink.
 * - Bare by default so icons sit cleanly beside typography without tinted boxes fighting the text;
 *   set `framed` only when a quiet neutral hairline plate is needed.
 */
export type DeckGlyphName
  = | 'triage'
    | 'ci'
    | 'review'
    | 'repair'
    | 'merge'
    | 'verify'
    | 'ship'
    | 'automations'
    | 'agents'
    | 'prompt'
    | 'skill'
    | 'codify'
    | 'primitives'
    | 'actions'
    | 'steering'
    | 'design'
    | 'sanity'
    | 'copy'
    | 'local-server'
    | 'flat-sub'
    | 'workflow'
    | 'infra'
    | 'disclosure'
    | 'features'
    | 'architecture'
    | 'decisions'
    | 'zero-ports'
    | 'events'

export type DeckGlyphOwner = 'factory' | 'human' | 'pass' | 'fail' | 'room' | 'neutral'

interface GlyphStroke {
  d: string
  weight?: number
}

interface GlyphSpec {
  strokes: readonly GlyphStroke[]
  dot: { x: number, y: number }
}

const {
  name,
  owner = 'neutral',
  size = 22,
  dot = true,
  framed = false,
  label,
} = defineProps<{
  name: DeckGlyphName
  owner?: DeckGlyphOwner
  size?: number
  dot?: boolean
  framed?: boolean
  label?: string
}>()

const GLYPHS: Readonly<Record<DeckGlyphName, GlyphSpec>> = {
  'triage': {
    strokes: [
      { d: 'M 4 5 H 20 L 14 12 V 16.5' },
      { d: 'M 4 5 L 10 12 V 16.5' },
    ],
    dot: { x: 10.5, y: 18.5 },
  },
  'ci': {
    strokes: [
      { d: 'M 14 4 H 6 A 2 2 0 0 0 4 6 V 18 A 2 2 0 0 0 6 20 H 18 A 2 2 0 0 0 20 18 V 10' },
      { d: 'M 8.5 12.2 L 11 14.7 L 15.8 9.8' },
    ],
    dot: { x: 17.5, y: 3.5 },
  },
  'review': {
    strokes: [
      { d: 'M 16.5 10.5 A 6 6 0 1 1 4.5 10.5 A 6 6 0 1 1 16.5 10.5' },
      { d: 'M 15 15 L 19.8 19.8' },
    ],
    dot: { x: 9, y: 9 },
  },
  'repair': {
    strokes: [
      { d: 'M 13.8 5.2 A 4.4 4.4 0 0 0 9.8 11.4 L 4.8 16.4 A 1.7 1.7 0 0 0 7.2 18.8 L 12.2 13.8 A 4.4 4.4 0 0 0 18.4 9.8 L 16.2 12 L 11.6 7.4 Z' },
    ],
    dot: { x: 16.2, y: 4.8 },
  },
  'merge': {
    strokes: [
      { d: 'M 7 4 V 7.5' },
      { d: 'M 7 14.5 V 20' },
      { d: 'M 17 20 V 15 A 4 4 0 0 0 13 11 H 10.5' },
    ],
    dot: { x: 5.5, y: 9.5 },
  },
  'verify': {
    strokes: [
      { d: 'M 19.5 12 A 7.5 7.5 0 1 1 12 4.5' },
      { d: 'M 15.8 12 A 3.8 3.8 0 1 1 12 8.2', weight: 0.85 },
      { d: 'M 12 12 L 15.6 8.4', weight: 0.9 },
    ],
    dot: { x: 16.8, y: 4.2 },
  },
  'ship': {
    strokes: [
      { d: 'M 12 3.5 C 15.2 6.2 16.4 9.8 16.4 14 H 7.6 C 7.6 9.8 8.8 6.2 12 3.5 Z' },
      { d: 'M 7.6 11.5 L 4.5 14.5 V 17 L 7.6 15.5', weight: 0.9 },
      { d: 'M 16.4 11.5 L 19.5 14.5 V 17 L 16.4 15.5', weight: 0.9 },
    ],
    dot: { x: 10.5, y: 17.5 },
  },
  'automations': {
    strokes: [
      { d: 'M 5 11 V 8 A 3 3 0 0 1 8 5 H 18' },
      { d: 'M 15.5 2.8 L 18.2 5 L 15.5 7.2' },
      { d: 'M 19 13 V 16 A 3 3 0 0 1 16 19 H 6' },
      { d: 'M 8.5 16.8 L 5.8 19 L 8.5 21.2' },
    ],
    dot: { x: 10.5, y: 10.5 },
  },
  'agents': {
    strokes: [
      { d: 'M 5 6 A 2 2 0 0 1 7 4 H 17 A 2 2 0 0 1 19 6 V 18 A 2 2 0 0 1 17 20 H 7 A 2 2 0 0 1 5 18 Z' },
      { d: 'M 8.5 8.5 H 15.5', weight: 0.9 },
      { d: 'M 8.5 12 H 15.5', weight: 0.85 },
      { d: 'M 8.5 15.5 H 12', weight: 0.85 },
    ],
    dot: { x: 13.5, y: 14 },
  },
  'prompt': {
    strokes: [
      { d: 'M 6.5 4.5 H 18 A 2 2 0 0 1 20 6.5 V 14.5 A 2 2 0 0 1 18 16.5 H 8.5 L 4.5 20 V 6.5 A 2 2 0 0 1 6.5 4.5 Z' },
      { d: 'M 8.5 10.5 H 12.8', weight: 0.9 },
    ],
    dot: { x: 14.5, y: 9 },
  },
  'skill': {
    strokes: [
      { d: 'M 7.5 3.5 H 14 L 18.5 8 V 18.5 A 2 2 0 0 1 16.5 20.5 H 7.5 A 2 2 0 0 1 5.5 18.5 V 5.5 A 2 2 0 0 1 7.5 3.5 Z' },
      { d: 'M 14 3.5 V 8 H 18.5', weight: 0.85 },
      { d: 'M 9 12.5 H 15', weight: 0.85 },
      { d: 'M 9 16 H 13', weight: 0.85 },
    ],
    dot: { x: 8.5, y: 7 },
  },
  'codify': {
    strokes: [
      { d: 'M 4 6 A 2 2 0 0 1 6 4 H 18 A 2 2 0 0 1 20 6 V 18 A 2 2 0 0 1 18 20 H 6 A 2 2 0 0 1 4 18 Z' },
      { d: 'M 8 9.2 L 11.2 12 L 8 14.8' },
    ],
    dot: { x: 13.2, y: 11.8 },
  },
  'primitives': {
    strokes: [
      { d: 'M 4.5 5.5 A 1 1 0 0 1 5.5 4.5 H 9.5 A 1 1 0 0 1 10.5 5.5 V 9.5 A 1 1 0 0 1 9.5 10.5 H 5.5 A 1 1 0 0 1 4.5 9.5 Z' },
      { d: 'M 4.5 14.5 A 1 1 0 0 1 5.5 13.5 H 9.5 A 1 1 0 0 1 10.5 14.5 V 18.5 A 1 1 0 0 1 9.5 19.5 H 5.5 A 1 1 0 0 1 4.5 18.5 Z' },
      { d: 'M 13.5 14.5 A 1 1 0 0 1 14.5 13.5 H 18.5 A 1 1 0 0 1 19.5 14.5 V 18.5 A 1 1 0 0 1 18.5 19.5 H 14.5 A 1 1 0 0 1 13.5 18.5 Z' },
    ],
    dot: { x: 15, y: 6 },
  },
  'actions': {
    strokes: [
      { d: 'M 6.5 12 H 11' },
      { d: 'M 11 12 C 13.5 12 13.5 7 16 7 H 19' },
      { d: 'M 11 12 C 13.5 12 13.5 17 16 17 H 19' },
      { d: 'M 17 5 L 19.2 7 L 17 9', weight: 0.9 },
      { d: 'M 17 15 L 19.2 17 L 17 19', weight: 0.9 },
    ],
    dot: { x: 3.5, y: 10.5 },
  },
  'steering': {
    strokes: [
      { d: 'M 5.5 17 C 8.5 17 10 12 13.5 10.5 L 18.5 8.5' },
      { d: 'M 14.5 6.8 L 19 8.3 L 16.8 12.4' },
    ],
    dot: { x: 4, y: 15.5 },
  },
  'design': {
    strokes: [
      { d: 'M 5 6 A 1.5 1.5 0 0 1 6.5 4.5 H 17.5 A 1.5 1.5 0 0 1 19 6 V 17.5 A 1.5 1.5 0 0 1 17.5 19 H 6.5 A 1.5 1.5 0 0 1 5 17.5 Z' },
      { d: 'M 5 10 H 19', weight: 0.85 },
      { d: 'M 10.5 10 V 19', weight: 0.85 },
    ],
    dot: { x: 13.5, y: 13 },
  },
  'sanity': {
    strokes: [
      { d: 'M 4.5 8.2 L 6.8 10.5 L 10.5 6.5' },
      { d: 'M 13 8.5 H 19.5', weight: 0.85 },
      { d: 'M 4.5 15.7 L 6.8 18 L 10.5 14' },
      { d: 'M 13 16 H 17.5', weight: 0.85 },
    ],
    dot: { x: 18, y: 14.5 },
  },
  'copy': {
    strokes: [
      { d: 'M 4.5 7 H 18.5' },
      { d: 'M 4.5 12 H 15.5', weight: 0.9 },
      { d: 'M 4.5 17 H 11.5', weight: 0.85 },
    ],
    dot: { x: 15.5, y: 15.5 },
  },
  'local-server': {
    strokes: [
      { d: 'M 4.5 7 A 2 2 0 0 1 6.5 5 H 17.5 A 2 2 0 0 1 19.5 7 V 17 A 2 2 0 0 1 17.5 19 H 6.5 A 2 2 0 0 1 4.5 17 Z' },
      { d: 'M 4.5 12 H 19.5', weight: 0.85 },
      { d: 'M 8 8.5 H 12.5', weight: 0.85 },
      { d: 'M 8 15.5 H 11.5', weight: 0.85 },
    ],
    dot: { x: 14.5, y: 14 },
  },
  'flat-sub': {
    strokes: [
      { d: 'M 4 7.5 A 2 2 0 0 1 6 5.5 H 18 A 2 2 0 0 1 20 7.5 V 16.5 A 2 2 0 0 1 18 18.5 H 6 A 2 2 0 0 1 4 16.5 Z' },
      { d: 'M 4 10 H 20', weight: 0.9 },
      { d: 'M 7.5 14.5 H 12', weight: 0.85 },
    ],
    dot: { x: 14.5, y: 13 },
  },
  'workflow': {
    strokes: [
      { d: 'M 4.5 9.5 L 12 5 L 19.5 9.5 L 12 14 Z' },
      { d: 'M 4.5 14.5 L 12 19 L 19.5 14.5', weight: 0.9 },
    ],
    dot: { x: 10.5, y: 8 },
  },
  'infra': {
    strokes: [
      { d: 'M 6.5 4.5 V 19.5' },
      { d: 'M 6.5 8.5 H 17.5' },
      { d: 'M 6.5 15.5 H 13' },
      { d: 'M 17.5 8.5 V 12.5', weight: 0.9 },
    ],
    dot: { x: 16, y: 14.5 },
  },
  'disclosure': {
    strokes: [
      { d: 'M 5 6.5 A 2 2 0 0 1 7 4.5 H 17 A 2 2 0 0 1 19 6.5 V 14.5 A 2 2 0 0 1 17 16.5 H 10 L 6 20 V 16.5 H 7 A 2 2 0 0 1 5 14.5 Z' },
      { d: 'M 8.5 9 H 12', weight: 0.85 },
      { d: 'M 8.5 12.5 H 15.5', weight: 0.85 },
    ],
    dot: { x: 13.8, y: 7.5 },
  },
  'features': {
    strokes: [
      { d: 'M 12 4 L 19.5 8.2 V 15.8 L 12 20 L 4.5 15.8 V 8.2 Z' },
      { d: 'M 4.5 8.2 L 12 12.4 L 19.5 8.2', weight: 0.85 },
      { d: 'M 12 12.4 V 20', weight: 0.85 },
    ],
    dot: { x: 10.5, y: 6.4 },
  },
  'architecture': {
    strokes: [
      { d: 'M 8.5 4.5 H 15.5 V 9 H 8.5 Z' },
      { d: 'M 12 9 V 13', weight: 0.9 },
      { d: 'M 6.5 13 H 17.5', weight: 0.9 },
      { d: 'M 6.5 13 V 15.5', weight: 0.9 },
      { d: 'M 17.5 13 V 15.5', weight: 0.9 },
      { d: 'M 4.5 15.5 H 8.5 V 19.5 H 4.5 Z' },
    ],
    dot: { x: 16, y: 16 },
  },
  'decisions': {
    strokes: [
      { d: 'M 12 20 V 12.5' },
      { d: 'M 12 12.5 C 12 9.5 9.5 8.5 6.5 8.5 H 5' },
      { d: 'M 7 6.5 L 4.8 8.5 L 7 10.5', weight: 0.9 },
      { d: 'M 12 12.5 C 12 9.5 14.5 8.5 17.5 8.5 H 19' },
      { d: 'M 17 6.5 L 19.2 8.5 L 17 10.5', weight: 0.9 },
    ],
    dot: { x: 10.5, y: 4.5 },
  },
  'zero-ports': {
    strokes: [
      { d: 'M 12 3.5 L 19 6.5 V 12 C 19 16.2 15.8 19.2 12 20.5 C 8.2 19.2 5 16.2 5 12 V 6.5 Z' },
      { d: 'M 11.5 12.5 L 15 9', weight: 0.9 },
      { d: 'M 12 9 H 15 V 12', weight: 0.9 },
    ],
    dot: { x: 8.2, y: 12.8 },
  },
  'events': {
    strokes: [
      { d: 'M 4 7 H 13.5' },
      { d: 'M 6.5 12 H 15' },
      { d: 'M 4 17 H 12.5' },
      { d: 'M 13.5 9.8 L 15.8 12 L 13.5 14.2', weight: 0.9 },
    ],
    dot: { x: 17.5, y: 10.5 },
  },
}

const spec = computed(() => GLYPHS[name])

/** Optical pen weight cut by rendered size, mirroring nuxtseo.com's `penDrawing`. */
const penWidth = computed(() => {
  if (size <= 18)
    return 1.95
  return size <= 26 ? 1.75 : 1.65
})

const dotSize = computed(() => (size <= 18 ? 3.4 : 3.2))
const dotOffset = computed(() => (dotSize.value - 3) / 2)
const frameSize = computed(() => size + Math.max(16, Math.round(size * 0.58)))
const frameRadius = computed(() => (size >= 30 ? '14px' : '8px'))
</script>

<template>
  <span
    class="deck-glyph"
    :class="{ framed }"
    :data-owner="owner"
    :style="framed ? { width: `${frameSize}px`, height: `${frameSize}px`, borderRadius: frameRadius } : undefined"
    :aria-hidden="label ? undefined : 'true'"
    :role="label ? 'img' : undefined"
    :aria-label="label"
  >
    <svg
      viewBox="0 0 24 24"
      :width="size"
      :height="size"
      fill="none"
      aria-hidden="true"
    >
      <path
        v-for="(stroke, idx) in spec.strokes"
        :key="idx"
        :d="stroke.d"
        stroke="currentColor"
        :stroke-width="penWidth * (stroke.weight ?? 1)"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <rect
        v-if="dot"
        class="glyph-dot"
        :x="spec.dot.x - dotOffset"
        :y="spec.dot.y - dotOffset"
        :width="dotSize"
        :height="dotSize"
        rx="0"
      />
    </svg>
  </span>
</template>

<style scoped>
.deck-glyph {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  line-height: 0;
}

.deck-glyph.framed {
  border: 1px solid var(--ui-border-accented);
  background: color-mix(in oklab, var(--ui-bg-elevated) 68%, var(--ui-bg));
  box-shadow: var(--elevation-inset);
}

.glyph-dot {
  fill: currentColor;
  opacity: 0.48;
}

.deck-glyph[data-owner='factory'] .glyph-dot {
  fill: var(--deck-factory);
  opacity: 1;
}

.deck-glyph[data-owner='human'] .glyph-dot {
  fill: var(--deck-human);
  opacity: 1;
}

.deck-glyph[data-owner='pass'] .glyph-dot {
  fill: var(--deck-pass);
  opacity: 1;
}

.deck-glyph[data-owner='fail'] .glyph-dot {
  fill: var(--deck-fail);
  opacity: 1;
}
</style>
