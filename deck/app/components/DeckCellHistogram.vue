<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { computed } from 'vue'

/**
 * A histogram drawn as cells. Each column is a stack of whole cells, one per
 * `per` units. The top cell carries the remainder as ░ ▒ ▓ density. Empty slots
 * keep a dot, so the scale stays visible. Density rises one row at a time.
 * Size it with `--cell`, `--gap-x` and `--gap-y`.
 */
const { values, per = 1, rows, owner = 'factory', label, axis = false, ticks = [], marker, span } = defineProps<{
  values: number[]
  /** Units one whole cell holds. */
  per?: number
  /** Slots per column. Defaults to the tallest column. */
  rows?: number
  owner?: Owner
  /** Accessible name for the chart. */
  label: string
  /** Draws the 0 and peak labels on the left. */
  axis?: boolean
  /** Sparse x labels under the given columns. */
  ticks?: { index: number, label: string }[]
  /** A column where a person decided. Flat amber, never textured. */
  marker?: { index: number, label: string }
  /** A contiguous range of columns to annotate (e.g. a dip while travelling). */
  span?: { from: number, to: number, label: string }
}>()

const peak = computed(() => Math.max(0, ...values))
const slots = computed(() => rows ?? Math.max(1, Math.ceil(peak.value / per)))

function density(fill: number) {
  if (fill >= 0.999)
    return 4
  if (fill > 0.66)
    return 3
  if (fill > 0.33)
    return 2
  return fill > 0.08 ? 1 : 0
}

const columns = computed(() => values.map(value => Array.from({ length: slots.value }, (_, row) => density(Math.max(0, Math.min(1, value / per - row))))))

/** The peak label sits at the top of the tallest column's top cell. */
const peakAt = computed(() => Math.min(1, Math.ceil(peak.value / per) / slots.value))
const spanTopRow = computed(() => {
  if (!span)
    return 0
  const maxInSpan = Math.max(0, ...values.slice(span.from, span.to + 1))
  return Math.ceil(maxInSpan / per) + 2
})
const textured = computed(() => owner === 'factory')
</script>

<template>
  <figure class="hist" :data-owner="owner" :data-axis="axis || undefined" :style="{ '--cols': values.length, '--rows': slots }">
    <div v-if="axis" class="y deck-axis" aria-hidden="true">
      <span :style="{ '--at': peakAt }">{{ peak }}</span>
      <span>0</span>
    </div>
    <div class="plot" role="img" :aria-label="label">
      <span v-if="marker" class="marker" :style="{ '--x': marker.index }">
        <span class="marker-label deck-axis">{{ marker.label }}</span>
      </span>
      <span
        v-if="span"
        class="span-note"
        :style="{ '--from': span.from, '--to': span.to, '--row': spanTopRow }"
      >
        <span class="span-label deck-axis">{{ span.label }}</span>
        <span class="span-bracket" aria-hidden="true" />
      </span>
      <span v-for="(column, x) in columns" :key="x" class="col">
        <span
          v-for="(d, row) in column"
          :key="row"
          class="cell"
          :class="[d ? 'on' : 'off', d && textured ? 'deck-tex' : '']"
          :data-d="d && d < 4 && textured ? d : undefined"
          :style="{ '--row': row, 'opacity': d && !textured && d < 4 ? d / 4 : undefined }"
        />
      </span>
    </div>
    <div v-if="ticks.length" class="x deck-axis" aria-hidden="true">
      <span v-for="tick in ticks" :key="tick.index" :style="{ '--x': tick.index }" :data-edge="tick.index === 0 ? 'start' : tick.index === values.length - 1 ? 'end' : undefined">{{ tick.label }}</span>
    </div>
  </figure>
</template>

<style scoped>
.hist {
  --cell: 32px;
  --gap-x: var(--deck-s-2);
  --gap-y: 4px;
  --pitch: calc(var(--cell) + var(--gap-x));
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--deck-s-3);
  margin: 0;
}

.hist[data-axis] {
  grid-template-columns: max-content max-content;
  justify-content: start;
  column-gap: var(--deck-s-4);
}

.hist[data-axis] .x {
  grid-column: 2;
}

.plot {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--cols), var(--cell));
  align-items: end;
  gap: var(--gap-x);
  padding-bottom: var(--deck-s-2);
  border-bottom: 2px solid var(--ui-text-dimmed);
}

.col {
  display: flex;
  flex-direction: column-reverse;
  gap: var(--gap-y);
}

.cell {
  position: relative;
  display: block;
  width: var(--cell);
  height: var(--cell);
}

.hist:not([data-owner='factory']) .cell.on {
  background: var(--tone);
}

.cell.off::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--hist-empty, var(--ui-border-accented));
  content: '';
  translate: -50% -50%;
}

.y {
  position: relative;
  min-width: 3ch;
  margin-bottom: calc(var(--deck-s-2) + 2px);
  align-self: end;
  height: calc(var(--rows) * (var(--cell) + var(--gap-y)));
  text-align: right;
}

.y span {
  --at: 0;
  position: absolute;
  right: 0;
  bottom: calc(var(--at) * (var(--rows) * (var(--cell) + var(--gap-y)) - var(--gap-y)));
  line-height: 1;
  translate: 0 50%;
}

.x {
  position: relative;
  height: 1.2em;
}

.x span {
  position: absolute;
  left: calc(var(--x) * var(--pitch) + var(--cell) / 2);
  translate: -50% 0;
  white-space: nowrap;
}

.x span[data-edge='start'] {
  left: 0;
  translate: none;
}

.x span[data-edge='end'] {
  right: 0;
  left: auto;
  translate: none;
}

/* A person's decision: one flat amber line through the whole column. */
.marker {
  position: absolute;
  top: calc(var(--deck-s-5) * -1);
  bottom: 0;
  left: calc(var(--x) * var(--pitch) + var(--cell) / 2 - 2px);
  width: 4px;
  background: var(--deck-human);
}

.marker-label {
  position: absolute;
  bottom: 100%;
  left: 50%;
  color: var(--deck-human);
  white-space: nowrap;
  translate: -50% calc(var(--deck-s-1) * -1);
}

/* Range annotation: bracket right above the dipped columns, stem lifting label clear of all bars. */
.span-note {
  position: absolute;
  top: calc(var(--deck-s-5) * -1);
  bottom: calc(var(--deck-s-2) + var(--row) * (var(--cell) + var(--gap-y)));
  left: calc(var(--from) * var(--pitch));
  width: calc((var(--to) - var(--from)) * var(--pitch) + var(--cell));
  display: grid;
  grid-template-rows: 1fr auto;
  justify-items: center;
  pointer-events: none;
  z-index: 2;
}

.span-note::before {
  content: '';
  grid-row: 1;
  width: 0;
  height: 100%;
  border-left: 2px dashed var(--ui-text-toned);
}

.span-label {
  position: absolute;
  bottom: 100%;
  left: 50%;
  color: var(--ui-text-highlighted);
  white-space: nowrap;
  translate: -50% calc(var(--deck-s-1) * -1);
}

.span-bracket {
  grid-row: 2;
  display: block;
  width: 100%;
  height: 10px;
  border-top: 2px solid var(--ui-text-toned);
  border-right: 2px solid var(--ui-text-toned);
  border-left: 2px solid var(--ui-text-toned);
}

/* Density rises one row at a time: each cell switches on, never fades.
   steps(1, start) turns the cell on as its delay ends. With steps(1, end) the final frame can
   round just short of the end and leave the top cells of tall columns hidden. */
@media (prefers-reduced-motion: no-preference) {
  .cell.on {
    animation: cell-on 1ms steps(1, start) both;
    animation-delay: calc(var(--row) * 70ms + 400ms);
  }
}

@keyframes cell-on {
  from {
    visibility: hidden;
  }
}
</style>
