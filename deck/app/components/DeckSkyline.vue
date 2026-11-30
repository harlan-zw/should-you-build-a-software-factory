<script setup lang="ts">
import { computed } from 'vue'

/**
 * The factory skyline: the title terrain drawn as stacks of square cells.
 * Same layout as the terrain: full width, the series read left to right,
 * a front ridge with full relief and fainter back ridges for depth (the same
 * values read at a different phase). Cells thin out toward each stack's tip,
 * █ ▓ ▒ ░, like smoke off a chimney. One amber cell sits on the front summit:
 * a person on top of the factory's work.
 */
const { series, columns = 48, ridges = 3, rows = 26 } = defineProps<{
  series: number[]
  /** Stacks across the slide. */
  columns?: number
  /** Layered ridges, front to back. */
  ridges?: number
  /** Cells from the ground to the top of the frame. */
  rows?: number
}>()

function resample(values: number[], length: number) {
  const n = values.length
  if (n === 0)
    return Array.from<number>({ length }).fill(0)
  return Array.from({ length }, (_, i) => {
    const t = length === 1 ? n - 1 : i / (length - 1) * (n - 1)
    const lo = Math.floor(t)
    const a = values[lo] ?? 0
    const b = values[Math.min(n - 1, lo + 1)] ?? a
    return a + (b - a) * (t - lo)
  })
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

interface Layer { z: number, opacity: number, heights: number[] }

/** The terrain's layout: back ridges are phase-shifted, low and faint; the front ridge has full relief. */
const layers = computed<Layer[]>(() => {
  const values = resample(series, columns)
  const max = Math.max(...values, 1)
  return Array.from({ length: ridges }, (_, index) => {
    const t = ridges === 1 ? 1 : index / (ridges - 1)
    const shift = Math.round((ridges - 1 - index) * columns / (ridges + 1))
    const phased = values.map((_, i) => values[(i + shift) % columns] ?? 0)
    // Back ridges stay low and quiet behind the title; the front ridge carries the relief.
    const baseline = lerp(0.16, 0.08, t)
    const amplitude = lerp(0.22, 0.55, t)
    return {
      z: index,
      opacity: [0.28, 0.5, 1][Math.min(2, index + 3 - ridges)] ?? 1,
      heights: phased.map(v => Math.max(1, Math.round((baseline + amplitude * v / max) * rows))),
    }
  })
})

const front = computed(() => layers.value.at(-1)!)
const summit = computed(() => front.value.heights.indexOf(Math.max(...front.value.heights)))

/** Density from the tip down: ░ at the tip, then ▒, ▓, and solid below. */
function density(fromTip: number) {
  if (fromTip === 0)
    return 1
  if (fromTip === 1)
    return 2
  if (fromTip < 4)
    return 3
  return undefined
}
</script>

<template>
  <div class="skyline" data-owner="factory" aria-hidden="true" :style="{ '--cols': columns, '--rows': rows }">
    <div v-for="layer in layers" :key="layer.z" class="layer" :style="{ opacity: layer.opacity, zIndex: layer.z }">
      <div v-for="(height, col) in layer.heights" :key="col" class="col">
        <span v-if="layer === front && col === summit" class="summit" />
        <span
          v-for="cell in height"
          :key="cell"
          class="cell deck-tex"
          :data-d="density(cell - 1)"
          :style="{ '--r': height - cell }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.skyline {
  --gap: 5px;
  position: absolute;
  inset: 0;
}

.layer {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  align-items: end;
  gap: var(--gap);
}

.col {
  display: grid;
  gap: var(--gap);
}

.cell,
.summit {
  display: block;
  aspect-ratio: 1;
}

.summit {
  background: var(--deck-human);
}

@media (prefers-reduced-motion: no-preference) {
  /* The skyline builds up one row at a time, from the ground. Stepped, not eased. */
  .cell {
    animation: skyline-in 1ms steps(1) both;
    animation-delay: calc(var(--r) * 35ms + 200ms);
  }

  .summit {
    animation: skyline-in 1ms steps(1) both;
    animation-delay: 950ms;
  }
}

@keyframes skyline-in {
  from {
    visibility: hidden;
  }
}
</style>
