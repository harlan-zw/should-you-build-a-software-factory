<script setup lang="ts">
import { useMutationObserver, useResizeObserver } from '@vueuse/core'
import { computed, onMounted, shallowRef, useTemplateRef } from 'vue'

/**
 * The Ridge: the factory's output as terrain, with one amber cell on the
 * summit. The cell is a person on top of the factory's work. It is the only
 * amber on the slide, so it stays flat and small.
 */
const { series, ridges = 4, columns = 96, height = 900, sun = 'dusk', animate = false, fill = false } = defineProps<{
  series: number[]
  ridges?: number
  columns?: number
  height?: number
  sun?: 'dusk' | 'dawn' | 'none'
  animate?: boolean
  fill?: boolean
}>()

// The front ridge's geometry, copied from UiRangeTerrain. The front ridge is
// the series itself, with a 0.08 baseline and a 0.55 amplitude.
const FRONT_BASELINE = 0.08
const FRONT_AMPLITUDE = 0.55

function resample(values: number[], length: number) {
  const n = values.length
  if (n === 0)
    return Array.from<number>({ length }).fill(0)
  if (length <= 1)
    return [values[n - 1] ?? 0]
  return Array.from({ length }, (_, i) => {
    const t = i / (length - 1) * (n - 1)
    const lo = Math.floor(t)
    const a = values[lo] ?? 0
    const b = values[Math.min(n - 1, lo + 1)] ?? a
    return a + (b - a) * (t - lo)
  })
}

/** The summit: the tallest column of the front ridge, and the grid row of its tip. */
const summit = computed(() => {
  const cols = Math.max(1, Math.round(columns))
  const rows = Math.max(14, Math.min(48, Math.round(height / 8)))
  const values = resample(series, cols)
  const max = Math.max(...series, 1)
  let column = 0
  for (let i = 1; i < values.length; i++) {
    if (values[i]! > values[column]!)
      column = i
  }
  const tall = Math.round(Math.min(1, FRONT_BASELINE + FRONT_AMPLITUDE * values[column]! / max) * rows)
  return { column, row: rows - tall }
})

// The terrain sizes its glyphs on the client, and the shade glyphs can come
// from a fallback font with a different advance. So the cell reads the summit
// glyph's real box instead of assuming columns are equal width.
const root = useTemplateRef<HTMLElement>('root')
const cell = shallowRef<{ left: number, top: number, width: number, height: number } | null>(null)

function place() {
  const el = root.value
  const front = el?.querySelectorAll<HTMLElement>('.terrain-ridge')
  const row = front?.[front.length - 1]?.children[summit.value.row]
  const text = row?.firstChild
  // Before the terrain renders its rows there is nothing to place yet. The
  // observers below call again once it has.
  if (!el || !row || !text || text.nodeType !== Node.TEXT_NODE || (text.textContent?.length ?? 0) <= summit.value.column)
    return
  const range = document.createRange()
  range.setStart(text, summit.value.column)
  range.setEnd(text, summit.value.column + 1)
  const glyph = range.getBoundingClientRect()
  const box = el.getBoundingClientRect()
  const track = row.getBoundingClientRect()
  // The deck may scale the slide; positions are in the slide's own pixels.
  const scale = el.offsetWidth ? box.width / el.offsetWidth : 1
  const h = track.height / scale
  cell.value = {
    left: (glyph.left - box.left) / scale,
    width: glyph.width / scale,
    top: (track.top - box.top) / scale - h,
    height: h,
  }
}

onMounted(() => {
  place()
  document.fonts?.ready.then(place)
})
useResizeObserver(root, place)
// The terrain sets its glyph size in an inline style once it has measured.
const terrain = computed(() => root.value?.querySelector<HTMLElement>('.range-terrain') ?? null)
useMutationObserver(terrain, place, { attributes: true, attributeFilter: ['style'] })
</script>

<template>
  <div ref="root" class="ridge" :data-fill="fill || undefined">
    <UiRangeTerrain :series :ridges :columns :height :sun :animate :fill />
    <span
      v-if="cell"
      class="summit"
      data-owner="human"
      aria-hidden="true"
      :style="{ left: `${cell.left}px`, top: `${cell.top}px`, width: `${cell.width}px`, height: `${cell.height}px` }"
    />
  </div>
</template>

<style scoped>
.ridge {
  position: relative;
}

.ridge[data-fill] {
  position: absolute;
  inset: 0;
}

.summit {
  position: absolute;
  z-index: 30;
  background: var(--tone);
}

/* The person lands on the summit last, one cell at a time. */
@media (prefers-reduced-motion: no-preference) {
  .summit {
    animation: ridge-land 480ms steps(4, jump-end) 1100ms both;
  }
}

@keyframes ridge-land {
  from {
    opacity: 0;
    transform: translateY(-400%);
  }
}
</style>
