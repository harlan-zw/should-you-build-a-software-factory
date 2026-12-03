<script setup lang="ts">
import { computed } from 'vue'

/**
 * The factory's output, week by week, as crates coming off a belt.
 * One column per week, read left to right, on a belt row along the floor.
 *
 * Data transforms:
 * - Height is log10(1 + merged) at `perDecade` rows per decade, so a week with
 *   1 merge still shows and the 1,000 a week weeks do not swamp the frame.
 * - Texture follows the week's own decade (under 10, 10 to 99, 100 and up):
 *   sparse dots, then lattice or checker stacks, then solid crates with lit
 *   windows.
 *   Log flattens the step change in height, so the texture carries it.
 * - Opacity follows the decade and the week over week log difference: a
 *   rising week burns brighter, a falling week dims. Each stack fades a little
 *   toward its top, and a coordinate hash adds a small shimmer.
 * - Behind the crates, the running total (cumulative sum, linear) piles up
 *   as a faint stockpile; it only clears the crates once the factory runs.
 * One amber cell stands on the week the factory started: the person who
 * switched it on.
 */
const { weeks, start, perDecade = 5, pile = 21 } = defineProps<{
  weeks: { from: string, merged: number }[]
  /** ISO date the factory started. The amber cell stands on that week. */
  start?: string
  /** Rows per decade of merges. */
  perDecade?: number
  /** Rows the running total reaches at the last week. */
  pile?: number
}>()

type Texture = 'sparse' | 'dots' | 'lattice' | 'checker' | 'dense' | 'solid'

interface Cell { key: string, texture: Texture, opacity: number, delay: number, back?: boolean }
interface Column { key: string, belt: number, cells: Cell[], person?: number }

/** A stable 0 to 1 noise from a cell's coordinates. */
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Crate texture from the week's decade and the cell's place under the tip. */
function crate(decade: number, rising: boolean, fromTip: number, x: number, y: number): Texture {
  if (decade === 0)
    return fromTip === 0 ? 'sparse' : 'dots'
  // Hand-made weeks: one texture per stack, lattice when the week rose, checker when it fell.
  if (decade === 1)
    return fromTip === 0 ? 'dots' : rising ? 'lattice' : 'checker'
  if (fromTip === 0)
    return 'checker'
  if (fromTip === 1)
    return 'dense'
  // Lit windows in the solid block: about one cell in five.
  return hash(x, y) > 0.8 ? 'lattice' : 'solid'
}

/** Stockpile texture: thins toward its top edge. */
function stock(fromTip: number): Texture {
  if (fromTip === 0)
    return 'sparse'
  return fromTip < 3 ? 'dots' : 'checker'
}

const stepMs = 10
const rowMs = 12
const leadMs = 80

const columns = computed<Column[]>(() => {
  const logs = weeks.map(w => Math.log10(1 + Math.max(0, w.merged)))
  const total = weeks.reduce((sum, w) => sum + Math.max(0, w.merged), 0) || 1
  const startIndex = start ? weeks.findLastIndex(w => w.from <= start) : -1
  let running = 0
  return weeks.map((week, x) => {
    running += Math.max(0, week.merged)
    const log = logs[x] ?? 0
    const height = Math.max(1, Math.round(log * perDecade))
    const decade = Math.min(2, Math.floor(log))
    const delta = log - (logs[x - 1] ?? log)
    const base = clamp(0.52 + 0.2 * decade + 0.35 * delta, 0.35, 1)
    const cells: Cell[] = Array.from({ length: height }, (_, y) => ({
      key: `c${y}`,
      texture: crate(decade, delta >= 0, height - 1 - y, x, y),
      // Fades a little toward the top of each stack, with a small hashed shimmer.
      opacity: clamp(base * (1 - 0.18 * y / height) + (hash(y, x) - 0.5) * 0.1, 0.3, 1),
      delay: leadMs + x * stepMs + (y + 1) * rowMs,
    }))
    const pileHeight = Math.round(running / total * pile)
    for (let y = height; y < pileHeight; y++) {
      cells.push({
        key: `p${y}`,
        texture: stock(pileHeight - 1 - y),
        opacity: 0.3 + (hash(x, y + 7) - 0.5) * 0.1,
        delay: leadMs + x * stepMs + (y + 1) * rowMs,
        back: true,
      })
    }
    return {
      key: week.from,
      belt: leadMs + x * stepMs,
      cells,
      person: x === startIndex ? leadMs + weeks.length * stepMs + pile * rowMs : undefined,
    }
  })
})
</script>

<template>
  <div class="output" data-owner="factory" aria-hidden="true" :style="{ '--cols': weeks.length }">
    <div v-for="column in columns" :key="column.key" class="col">
      <span class="cell belt" :style="{ '--delay': `${column.belt}ms` }" />
      <span
        v-for="cell in column.cells"
        :key="cell.key"
        class="cell"
        :data-t="cell.texture"
        :data-back="cell.back || undefined"
        :style="{ 'opacity': cell.opacity, '--delay': `${cell.delay}ms` }"
      />
      <span v-if="column.person !== undefined" class="cell person" :style="{ '--delay': `${column.person}ms` }" />
    </div>
  </div>
</template>

<style scoped>
.output {
  --gap: 5px;
  --dot: var(--deck-dot);
  --tone: var(--deck-factory);
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  align-items: end;
  gap: var(--gap);
}

.col {
  display: flex;
  flex-direction: column-reverse;
  gap: var(--gap);
}

.cell {
  display: block;
  aspect-ratio: 1;
}

/* Micro-textures, all on the family dither dot. Coverage rises down the list. */
[data-t='sparse'] {
  background: conic-gradient(at var(--dot) var(--dot), transparent 75%, var(--tone) 0) 0 0 / calc(var(--dot) * 3) calc(var(--dot) * 3);
}

[data-t='dots'] {
  background: repeating-conic-gradient(var(--tone) 0 25%, transparent 0 100%) 0 0 / calc(var(--dot) * 2) calc(var(--dot) * 2);
}

/* A window grid: thin bars, square panes. */
[data-t='lattice'] {
  background: conic-gradient(from 90deg at var(--dot) var(--dot), transparent 0 25%, var(--tone) 0) 0 0 / calc(var(--dot) * 4) calc(var(--dot) * 4);
}

[data-t='checker'] {
  background: repeating-conic-gradient(var(--tone) 0 25%, transparent 0 50%) 0 0 / calc(var(--dot) * 2) calc(var(--dot) * 2);
}

[data-t='dense'] {
  background: repeating-conic-gradient(var(--tone) 0 75%, transparent 0 100%) 0 0 / calc(var(--dot) * 2) calc(var(--dot) * 2);
}

[data-t='solid'] {
  background: var(--tone);
}

/* The belt: rollers, one dot wide. */
.belt {
  opacity: 0.55;
  background: repeating-linear-gradient(90deg, var(--tone) 0 var(--dot), transparent 0 calc(var(--dot) * 3));
}

.person {
  background: var(--deck-human);
}

@media (prefers-reduced-motion: no-preference) {
  /* The line runs left to right and each week stacks up row by row. Stepped, not eased. */
  .cell {
    animation: output-in 1ms steps(1) both;
    animation-delay: var(--delay);
  }
}

@keyframes output-in {
  from {
    visibility: hidden;
  }
}
</style>
