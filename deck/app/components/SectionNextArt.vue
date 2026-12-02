<script setup lang="ts">
import { computed } from 'vue'

/**
 * The factory looking forward. One column per measured week, then a cone of
 * weeks not yet built. All drawn in the skyline's square cells.
 *
 * The math, in order:
 * - Weekly merges are square-root scaled, so the quiet months still show.
 * - A trailing min/max envelope over `lookback` weeks gives each week a solid
 *   core (the minimum), a body (the week itself) and a faint ghost (the maximum).
 * - Inside factory months, a share of core cells is hollow. The share is that
 *   month's closed-without-merge rate, so the hollow cells thin out as waste fell.
 * - The cone keeps the last envelope's centre flat and widens it by the
 *   weekly volatility (spread of first differences) times sqrt(t), scaled to
 *   fit the frame. Its edges are hollow frames; below it sits a blueprint floor.
 *   Cell density is the same mass spread wider, so it thins as 1/width.
 *   It is a shape of uncertainty, not a forecast.
 * - Cell choice uses a coordinate hash, so the same data gives the same drawing.
 * One amber cell, a person, stands on the last measured week.
 */
interface Week { from: string, range: string, merged: number }
interface Month { month: string, range: string, factory: { merged: number, closedUnmerged: number } }

const { weeks, months, ahead = 17, lookback = 5, peak = 17, ceiling = 27 } = defineProps<{
  weeks: Week[]
  /** Factory PRs per month: merged and closed without merging. */
  months: Month[]
  /** Future columns in the cone. */
  ahead?: number
  /** Weeks in the moving min/max envelope. */
  lookback?: number
  /** Rows the busiest measured week reaches. */
  peak?: number
  /** Rows the cone may reach. */
  ceiling?: number
}>()

type Texture = 'solid' | 'hollow' | 'dots' | 'sparse' | 'lattice' | 'd1' | 'd2' | 'd3'

interface Cell { x: number, y: number, tex: Texture, opacity: number }

/** A stable 0 to 1 value per grid coordinate. */
function hash(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Closed-without-merge share per month, for factory months only. */
const waste = computed(() => new Map(months.map(({ month, factory }) => {
  const closed = factory.merged + factory.closedUnmerged
  return [month, closed ? factory.closedUnmerged / closed : 0]
})))

/** The day the factory's data starts. */
const start = computed(() => months.map(m => m.range.split('..')[0] ?? '').sort()[0] ?? '')

/** A week's waste share, or undefined before the factory started. */
function shareOf(week: Week) {
  const end = week.range.split('..')[1] ?? week.from
  return end >= start.value ? waste.value.get(week.from.slice(0, 7)) : undefined
}

const scaled = computed(() => {
  const roots = weeks.map(week => Math.sqrt(week.merged))
  const max = Math.max(...roots, 1)
  return roots.map(r => r / max * peak)
})

/** Trailing min and max over the window, in rows. */
const envelope = computed(() => scaled.value.map((_, i) => {
  const span = scaled.value.slice(Math.max(0, i - lookback + 1), i + 1)
  return { lo: Math.min(...span), hi: Math.max(...span) }
}))

const past = computed<Cell[]>(() => {
  const n = weeks.length
  return weeks.flatMap((week, x) => {
    const share = shareOf(week)
    const factory = share !== undefined
    const { lo, hi } = envelope.value[x]!
    const top = Math.max(1, Math.round(scaled.value[x]!))
    const core = Math.min(top - 1, Math.floor(lo))
    const ghost = Math.max(top, Math.round(hi))
    // Older weeks sit further back.
    const opacity = 0.42 + 0.58 * (x / Math.max(1, n - 1)) ** 1.6
    return Array.from({ length: ghost }, (_, y): Cell => {
      let tex: Texture
      if (y >= top)
        tex = 'sparse'
      else if (y === top - 1)
        tex = 'd2'
      else if (y >= core)
        tex = 'd3'
      else if (!factory)
        tex = 'dots'
      else
        tex = hash(x, y) < share * 1.4 ? 'hollow' : 'solid'
      return { x, y, tex, opacity: y >= top ? opacity * 0.6 : opacity }
    })
  })
})

/** The last measured week's top, where the person stands. */
const summit = computed(() => {
  const x = weeks.length - 1
  return { x, y: Math.max(1, Math.round(scaled.value[x] ?? 0)) }
})

const future = computed<Cell[]>(() => {
  const n = weeks.length
  const last = envelope.value[n - 1]
  if (!last)
    return []
  const mid = (last.lo + last.hi) / 2
  const half0 = Math.max(1, (last.hi - last.lo) / 2)
  // Volatility: the spread of week-to-week changes over the last 16 weeks.
  const recent = scaled.value.slice(-17)
  const diffs = recent.slice(1).map((v, i) => v - recent[i]!)
  const mean = diffs.reduce((a, b) => a + b, 0) / Math.max(1, diffs.length)
  const sigma = Math.sqrt(diffs.reduce((a, d) => a + (d - mean) ** 2, 0) / Math.max(1, diffs.length))
  // Scale the spread so the cone's top edge just meets the ceiling at the far end.
  const fit = Math.min(1, (ceiling - 1 - mid - half0) / Math.max(1e-6, sigma * Math.sqrt(ahead)))
  return Array.from({ length: ahead }).flatMap((_, i) => {
    const t = i + 1
    const x = n + i
    const half = half0 + fit * sigma * Math.sqrt(t)
    const floor = Math.max(0, Math.floor(mid - half))
    const edge = Math.ceil(mid + half)
    const top = Math.min(ceiling, edge)
    // Same mass, spread wider: density falls as 1 / width.
    const mass = 1.3 * half0 / half
    const fade = 1 - 0.72 * (t / ahead)
    const cells: Cell[] = []
    for (let y = 0; y < top; y++) {
      // Below the cone: the floor already drawn, as a blueprint.
      if (y < floor) {
        cells.push({ x, y, tex: 'lattice', opacity: 0.6 * fade })
        continue
      }
      // The cone's outline, drawn as a frame so its widening reads from afar.
      if ((y === edge - 1) || (floor > 0 && y === floor)) {
        cells.push({ x, y, tex: 'hollow', opacity: 0.7 * fade })
        continue
      }
      const z = Math.abs((y + 0.5 - mid) / half)
      const q = clamp(mass * (1 - z * z), 0, 1)
      if (hash(x, y) >= 0.1 + 0.9 * q)
        continue
      const tex: Texture = z < 0.25 ? 'lattice' : z < 0.5 ? 'd2' : z < 0.75 ? 'd1' : 'sparse'
      cells.push({ x, y, tex, opacity: fade * (0.5 + 0.5 * (1 - z)) })
    }
    return cells
  })
})

const cells = computed(() => [...past.value, ...future.value])
const columns = computed(() => weeks.length + ahead)
</script>

<template>
  <div class="next" data-owner="factory" aria-hidden="true" :style="{ '--cols': columns }">
    <span
      v-for="cell in cells"
      :key="`${cell.x}:${cell.y}`"
      class="cell"
      :class="{ 'deck-tex': cell.tex.startsWith('d') }"
      :data-tex="cell.tex"
      :data-d="cell.tex.startsWith('d') ? cell.tex.slice(1) : undefined"
      :style="{ '--x': cell.x, '--y': cell.y, 'opacity': cell.opacity.toFixed(2) }"
    />
    <span class="cell summit" :style="{ '--x': summit.x, '--y': summit.y }" />
  </div>
</template>

<style scoped>
.next {
  --tone: var(--deck-factory);
  --gap: 5px;
  --pitch: calc(100cqw / var(--cols));
  position: absolute;
  inset: 0;
  container-type: size;
}

.cell {
  position: absolute;
  bottom: calc(var(--y) * var(--pitch));
  left: calc(var(--x) * var(--pitch));
  width: calc(var(--pitch) - var(--gap));
  aspect-ratio: 1;
}

/* Micro-textures. Close up each cell has its own grain; from afar they read as one shape. */
.cell[data-tex='solid'] {
  background: var(--tone);
}

/* Discarded work: a hollow frame. */
.cell[data-tex='hollow'] {
  box-shadow: inset 0 0 0 2px var(--tone);
}

/* Before the factory: a fine dot grid. */
.cell[data-tex='dots'] {
  background: radial-gradient(circle, var(--tone) 0 1.4px, transparent 1.8px) 0 0 / 6px 6px;
}

/* The envelope's ghost and the cone's edge: a few dots. */
.cell[data-tex='sparse'] {
  background: radial-gradient(circle, var(--tone) 0 1.4px, transparent 1.8px) 1px 1px / 9px 9px;
}

/* Not yet built: a blueprint lattice of windows. */
.cell[data-tex='lattice'] {
  background:
    repeating-linear-gradient(90deg, var(--tone) 0 1.5px, transparent 1.5px 7px),
    repeating-linear-gradient(0deg, var(--tone) 0 1.5px, transparent 1.5px 7px);
  box-shadow: inset 0 0 0 1.5px var(--tone);
}

.summit {
  background: var(--deck-human);
}

@media (prefers-reduced-motion: no-preference) {
  /* Time sweeps left to right, one week at a time. Stepped, not eased. */
  .cell {
    animation: next-in 1ms steps(1) both;
    animation-delay: calc(var(--x) * 11ms + var(--y) * 4ms + 100ms);
  }

  .summit {
    animation-delay: 700ms;
  }
}

@keyframes next-in {
  from {
    visibility: hidden;
  }
}
</style>
