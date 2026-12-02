<script setup lang="ts">
import { computed } from 'vue'

/**
 * Everything the factory merged, gathered into one sun on the horizon. One
 * cell is one merged pull request. Cells fill the upper half plane outward
 * from the centre along an Archimedean sweep, so day d owns the cells from
 * cum(d - 1) to cum(d). The radius follows sqrt(2 * cumulative merged / pi):
 * an equal-area polar map, where each day lays down an arc like a tree ring.
 *
 * Texture is that day's effort per merge: log1p(fix commits + conflict fixes
 * + CI fixes + review findings) minus log1p(merged), ranked into six
 * quantiles from sparse dots to solid. Harder days look denser. Opacity is
 * 1 - 0.55 * sqrt(share of merges so far), so the oldest work glows at the
 * core. Pull requests opened but not merged in this window make a faint rim. The one amber cell at the
 * centre is the person who started it.
 */
interface Day {
  date: string
  opened: number
  merged: number
  fixCommits: number
  conflictResolutions: number
  reviewFindings: number
  ciFixed: number
}

const { days, cell = 24, gap = 4 } = defineProps<{
  days: Day[]
  /** Cell size in px. Keep it a multiple of 6 so the dither tiles fit. */
  cell?: number
  gap?: number
}>()

/** Micro textures from sparse to solid. */
const TEXTURES = ['sparse', 'd1', 'd2', 'lattice', 'd3', 'solid'] as const
type Texture = typeof TEXTURES[number] | 'rim' | 'human'

interface Cell { x: number, y: number, texture: Texture, opacity: number, step: number }

/**
 * Grid offsets in the upper half plane, in Archimedean spiral order: each
 * half turn sweeps left to right and moves one cell outward. The key is the
 * turn index plus the fraction of the sweep, so a run of cells lies along an
 * arc and the next sweep starts just outside it.
 */
function sweepOrder(count: number) {
  const radius = Math.ceil(Math.sqrt(2 * count / Math.PI)) + 2
  const offsets: { x: number, y: number, key: number }[] = []
  for (let y = -radius; y <= 0; y++) {
    for (let x = -radius; x <= radius; x++) {
      const turn = 1 - Math.atan2(-y, x) / Math.PI
      const r = Math.hypot(x, y)
      offsets.push({ x, y, key: Math.round(r - turn) + turn })
    }
  }
  return offsets.sort((p, q) => p.key - q.key).slice(0, count)
}

/** Rank each value into `bins` quantile classes. */
function quantiles(values: number[], bins: number) {
  const sorted = [...values].sort((a, b) => a - b)
  return values.map((v) => {
    const below = sorted.filter(s => s < v).length
    return Math.min(bins - 1, Math.floor(below / sorted.length * bins))
  })
}

const STEPS = 18

const model = computed(() => {
  const active = days.filter(d => d.merged > 0)
  const effort = active.map(d => Math.log1p(d.fixCommits + d.conflictResolutions + d.ciFixed + d.reviewFindings) - Math.log1p(d.merged))
  const rank = quantiles(effort, TEXTURES.length)
  const merged = active.reduce((sum, d) => sum + d.merged, 0)
  const opened = days.reduce((sum, d) => sum + d.opened, 0)
  const rim = Math.max(0, opened - merged)
  const order = sweepOrder(1 + merged + rim)

  const cells: Cell[] = [{ x: 0, y: 0, texture: 'human', opacity: 1, step: STEPS + 2 }]
  let i = 1
  active.forEach((day, k) => {
    for (let n = 0; n < day.merged; n++, i++) {
      const share = (i - 1) / merged
      cells.push({
        ...order[i]!,
        texture: TEXTURES[rank[k]!]!,
        opacity: 1 - 0.55 * Math.sqrt(share),
        step: Math.floor(share * STEPS),
      })
    }
  })
  for (; i < order.length; i++)
    cells.push({ ...order[i]!, texture: 'rim', opacity: 0.4, step: STEPS })

  const spanX = Math.max(...cells.map(c => Math.abs(c.x)))
  const spanY = Math.max(...cells.map(c => -c.y))
  return { cells, spanX, spanY }
})
</script>

<template>
  <div
    class="final-art"
    data-owner="factory"
    aria-hidden="true"
    :style="{ '--cell': `${cell}px`, '--gap': `${gap}px`, '--span-x': model.spanX, '--span-y': model.spanY }"
  >
    <span
      v-for="(c, index) in model.cells"
      :key="index"
      class="cell"
      :class="c.texture === 'd1' || c.texture === 'd2' || c.texture === 'd3' || c.texture === 'solid' ? 'deck-tex' : undefined"
      :data-t="c.texture"
      :data-d="c.texture.startsWith('d') ? c.texture.slice(1) : undefined"
      :style="{ '--x': c.x, '--y': c.y, '--step': c.step, 'opacity': c.opacity }"
    />
  </div>
</template>

<style scoped>
.final-art {
  --pitch: calc(var(--cell) + var(--gap));
  position: absolute;
  right: 0;
  bottom: 0;
  width: calc((var(--span-x) * 2 + 1) * var(--pitch) - var(--gap));
  height: calc((var(--span-y) + 1) * var(--pitch) - var(--gap));
}

.cell {
  --tone: var(--deck-factory);
  position: absolute;
  left: calc((var(--x) + var(--span-x)) * var(--pitch));
  top: calc((var(--y) + var(--span-y)) * var(--pitch));
  width: var(--cell);
  height: var(--cell);
}

/* Two dots per 12px tile: the lightest days. */
.cell[data-t='sparse'] {
  background:
    conic-gradient(from 270deg at var(--deck-dot) var(--deck-dot), var(--tone) 25%, transparent 0) 0 0 / calc(var(--deck-dot) * 4) calc(var(--deck-dot) * 4),
    conic-gradient(from 270deg at var(--deck-dot) var(--deck-dot), var(--tone) 25%, transparent 0) calc(var(--deck-dot) * 2) calc(var(--deck-dot) * 2) / calc(var(--deck-dot) * 4) calc(var(--deck-dot) * 4);
}

/* A window grid: lines one dot wide, two dots apart. */
.cell[data-t='lattice'] {
  background:
    linear-gradient(to right, var(--tone) var(--deck-dot), transparent 0) 0 0 / calc(var(--deck-dot) * 2) 100%,
    linear-gradient(to bottom, var(--tone) var(--deck-dot), transparent 0) 0 0 / 100% calc(var(--deck-dot) * 2);
}

/* Opened, not merged in this window: a faint rim, one dot per 12px tile. */
.cell[data-t='rim'] {
  background: conic-gradient(from 270deg at var(--deck-dot) var(--deck-dot), var(--tone) 25%, transparent 0) 0 0 / calc(var(--deck-dot) * 4) calc(var(--deck-dot) * 4);
}

.cell[data-t='human'] {
  background: var(--deck-human);
}

@media (prefers-reduced-motion: no-preference) {
  /* The sun lays down its arcs in date order, one step at a time. The person shows last. */
  .cell {
    animation: final-in 1ms steps(1, start) both;
    animation-delay: calc(var(--step) * 60ms + 150ms);
  }
}

@keyframes final-in {
  from {
    visibility: hidden;
  }
}
</style>
