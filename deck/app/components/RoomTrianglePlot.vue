<script setup lang="ts">
import type { Corner, Point, RoomDot, XY } from '#shared/room'
import { computed, useId } from 'vue'
import { CORNERS, pointToXY, stackDots } from '#shared/room'

/**
 * The fast, good, cheap triangle, drawn in cells and ink. Pure: it draws
 * what it is given. `RoomTriangle` feeds it the live room.
 *
 * The room is plain ink: one square dot per phone, filled when the phone
 * runs a factory and outlined when it does not. `me` is the speaker's own
 * judgement, so it is flat amber, joined in order by one amber line.
 */
export interface RoomMark {
  label: string
  point: Point
  /** Which side of the mark the label sits on. */
  side?: 'left' | 'right'
}

const { side = 640, dots = [], me = [], cell = 12, label = 34, empty } = defineProps<{
  /** Triangle side in px. */
  side?: number
  dots?: readonly RoomDot[]
  me?: readonly RoomMark[]
  /** Largest dot size in px. Stacks shrink their dots to stay apart. */
  cell?: number
  /** Corner label size in px. */
  label?: number
  /** Shown in the middle when there are no dots. */
  empty?: string
}>()

const padX = computed(() => label * 3)
const padY = computed(() => label * 1.9)
const height = computed(() => side * Math.sqrt(3) / 2)
const width = computed(() => side + padX.value * 2)
const viewHeight = computed(() => height.value + padY.value * 2)

const corners = computed<Record<Corner, XY>>(() => ({
  quality: { x: padX.value + side / 2, y: padY.value },
  ship: { x: padX.value, y: padY.value + height.value },
  money: { x: padX.value + side, y: padY.value + height.value },
}))

const at = (point: Point) => pointToXY(point, corners.value)
const outline = computed(() => CORNERS.map(({ id }) => `${corners.value[id].x},${corners.value[id].y}`).join(' '))

/** The thirds grid: every place three either-or answers can land. */
const lattice = computed(() => {
  const lines: Array<[XY, XY]> = []
  for (const third of [1 / 3, 2 / 3]) {
    const rest = 1 - third
    lines.push([at([third, rest, 0]), at([third, 0, rest])])
    lines.push([at([rest, third, 0]), at([0, third, rest])])
    lines.push([at([rest, 0, third]), at([0, rest, third])])
  }
  return lines
})

const stacked = computed(() => stackDots(dots))

/** Dots in a stack sit one pitch apart. A big stack tightens so it never spans more than a fifth of a side. */
const pitch = computed(() => {
  const ring = Math.ceil((Math.sqrt(stacked.value.largest) - 1) / 2)
  const span = 2 * ring + 1
  return Math.min(cell * 1.4, side / 5 / span)
})
const dotSize = computed(() => pitch.value * 0.72)

const placed = computed(() => stacked.value.dots.map((dot) => {
  const centre = at(dot.point)
  return {
    key: dot.key,
    runs: dot.runs,
    x: centre.x + dot.slot[0] * pitch.value - dotSize.value / 2,
    y: centre.y + dot.slot[1] * pitch.value - dotSize.value / 2,
  }
}))

const arrow = `room-arrow-${useId()}`
const meSize = computed(() => Math.max(cell * 1.8, label * 0.7))
const marks = computed(() => me.map(mark => ({ ...mark, ...at(mark.point) })))
/** Ends the line short of the last mark, so the arrowhead shows beside its cell. */
const path = computed(() => {
  const points = marks.value.map(mark => ({ x: mark.x, y: mark.y }))
  const last = points.at(-1)
  const before = points.at(-2)
  if (last && before) {
    const length = Math.hypot(last.x - before.x, last.y - before.y) || 1
    const cut = Math.min(meSize.value, length / 2)
    points[points.length - 1] = { x: last.x - (last.x - before.x) / length * cut, y: last.y - (last.y - before.y) / length * cut }
  }
  return points.map(point => `${point.x},${point.y}`).join(' ')
})
</script>

<template>
  <svg
    class="plot"
    :viewBox="`0 0 ${width} ${viewHeight}`"
    :width
    :height="viewHeight"
    role="img"
    :aria-label="`Trade-off triangle: ${CORNERS.map(corner => corner.label).join(', ')}. ${dots.length} ${dots.length === 1 ? 'phone' : 'phones'}.`"
  >
    <line
      v-for="([from, to], index) in lattice"
      :key="index"
      class="lattice"
      :x1="from.x"
      :y1="from.y"
      :x2="to.x"
      :y2="to.y"
    />
    <polygon class="edge" :points="outline" />

    <text class="corner" :x="corners.quality.x" :y="corners.quality.y - label * 0.6" text-anchor="middle" :style="{ fontSize: `${label}px` }">
      Code quality
    </text>
    <text class="corner" :x="corners.ship.x" :y="corners.ship.y + label * 1.3" text-anchor="middle" :style="{ fontSize: `${label}px` }">
      Ship time
    </text>
    <text class="corner" :x="corners.money.x" :y="corners.money.y + label * 1.3" text-anchor="middle" :style="{ fontSize: `${label}px` }">
      Money
    </text>

    <text
      v-if="!dots.length && empty"
      class="empty"
      :x="corners.quality.x"
      :y="padY + height * 0.66"
      text-anchor="middle"
      :style="{ fontSize: `${label * 0.7}px` }"
    >
      {{ empty }}
    </text>

    <rect
      v-for="dot in placed"
      :key="dot.key"
      class="dot"
      :data-runs="dot.runs || undefined"
      :x="dot.x"
      :y="dot.y"
      :width="dotSize"
      :height="dotSize"
    />

    <defs v-if="marks.length > 1">
      <marker :id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" class="me-arrow" />
      </marker>
    </defs>
    <polyline v-if="marks.length > 1" class="me-path" :points="path" :marker-end="`url(#${arrow})`" />
    <g v-for="mark in marks" :key="mark.label" class="me">
      <rect :x="mark.x - meSize / 2" :y="mark.y - meSize / 2" :width="meSize" :height="meSize" />
      <text
        :x="mark.side === 'left' ? mark.x - meSize : mark.x + meSize"
        :y="mark.y"
        :text-anchor="mark.side === 'left' ? 'end' : 'start'"
        dominant-baseline="central"
        :style="{ fontSize: `${label * 0.85}px` }"
      >
        {{ mark.label }}
      </text>
    </g>
  </svg>
</template>

<style scoped>
.plot {
  display: block;
  max-width: 100%;
  height: auto;
  overflow: visible;
}

.edge {
  fill: none;
  stroke: var(--ui-border-accented);
  stroke-width: 2;
}

.lattice {
  stroke: var(--ui-border);
  stroke-dasharray: 2 6;
  stroke-width: 2;
}

.corner {
  fill: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-weight: var(--wght-title);
}

.empty {
  fill: var(--ui-text-dimmed);
  font-family: var(--font-mono);
}

/* Room as pixels: one square per phone, plain ink. Filled runs a factory;
   outlined does not. */
.dot {
  fill: var(--ui-bg);
  stroke: var(--ui-text-highlighted);
  stroke-width: 2;
  animation: room-dot-in 450ms steps(3, end) both;
}

.dot[data-runs] {
  fill: var(--ui-text-highlighted);
}

/* The speaker's own judgement: flat amber, never textured. */
.me rect {
  fill: var(--deck-human);
}

.me text {
  fill: var(--deck-human);
  font-family: var(--font-display);
  font-weight: var(--wght-title);
}

.me-arrow {
  fill: var(--deck-human);
}

.me-path {
  fill: none;
  stroke: var(--deck-human);
  stroke-dasharray: 6 8;
  stroke-width: 3;
}

@keyframes room-dot-in {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dot {
    animation: none;
  }
}
</style>
