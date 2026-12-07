<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { usePreferredReducedMotion } from '@vueuse/core'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface DeckRailStation {
  title: string
  detail?: string
  owner?: Owner
  /** A measured count for this station, with its own unit. */
  stat?: { value: string, label: string }
  /** Work laps a small ring of cells here before moving on. */
  loop?: boolean
}

/**
 * The pipeline as one rail of cells. A single work item steps along it one
 * cell at a time, laps the ring `laps` times (or when `laps === 'infinite'`,
 * breaks out of the ring like Snake — coiling outward cell-by-cell until the
 * loop overtakes the entire slide), and stops at the flat amber gate.
 */
const { stations, label, cells = 32, laps = 1, showCounter = false } = defineProps<{
  stations: DeckRailStation[]
  label: string
  cells?: number
  /** Number of ring laps before exiting to the gate, or `'infinite'` to grow a coiling snake. */
  laps?: number | 'infinite'
  /** Shows a live loop counter directly under the rail. */
  showCounter?: boolean
}>()

const last = cells - 1
/** The last station reads right to left from the gate, so it keeps the last five cells. */
const endFrom = cells - 5
/** The other stations share the rail before it evenly. */
const columns = computed(() => stations.map((_, index) => index === stations.length - 1 ? last : Math.round(index * (endFrom - 8) / Math.max(1, stations.length - 2))))
const ringAt = computed(() => {
  const index = stations.findIndex(station => station.loop)
  return index < 0 ? undefined : Math.min(columns.value[index]!, last - 3)
})

const key = (x: number, y: number) => `${x},${y}`

/** Base compact 3x3 ring cells clockwise around `(at..at+2, 0..2)`. */
function baseRing(at: number): { x: number, y: number }[] {
  return [
    { x: at, y: 0 },
    { x: at + 1, y: 0 },
    { x: at + 2, y: 0 },
    { x: at + 2, y: 1 },
    { x: at + 2, y: 2 },
    { x: at + 1, y: 2 },
    { x: at, y: 2 },
    { x: at, y: 1 },
  ]
}

/**
 * Continuous zero-jump, zero-overlap Snake coil starting out of `(at, 2)` and winding
 * outward with crisp 1-cell gaps until it overtakes the entire canvas below the rail
 * (never crossing the amber Human gate at `x = last`).
 */
function buildSnake(at: number): { x: number, y: number, turn: boolean }[] {
  const maxX = Math.max(at + 4, last - 2)
  const maxY = 10
  const clampX = (x: number) => Math.max(1, Math.min(maxX, x))
  const pts: { x: number, y: number, turn: boolean }[] = [{ x: at, y: 2, turn: false }]

  const go = (tx: number, ty: number, markTurn = false) => {
    const cx = clampX(tx)
    const cy = Math.max(1, Math.min(maxY, ty))
    let { x, y } = pts.at(-1)!
    while (x !== cx || y !== cy) {
      if (x !== cx)
        x += Math.sign(cx - x)
      else
        y += Math.sign(cy - y)
      pts.push({ x, y, turn: markTurn && x === cx && y === cy })
    }
  }

  // Coils expanding around the 3x3 ring (at..at+2, 0..2), then serpentine across the left half.
  const waypoints: [number, number, boolean][] = [
    [at, 4, false],
    [at + 4, 4, false],
    [at + 4, 1, true],
    [at + 6, 1, false],
    [at + 6, 6, false],
    [at - 2, 6, false],
    [at - 2, 1, true],
    [at - 4, 1, false],
    [at - 4, 8, false],
    [at + 8, 8, false],
    [at + 8, 1, true],
    [at + 10, 1, false],
    [at + 10, 10, false],
    [at - 6, 10, false],
    [at - 6, 1, true],
  ]

  // Continue snaking left column-by-column (stride 2) until reaching x = 1.
  let leftX = at - 8
  while (leftX >= 1) {
    waypoints.push([leftX, 1, false], [leftX, 10, true])
    leftX -= 2
    if (leftX >= 1) {
      waypoints.push([leftX, 10, false], [leftX, 1, true])
      leftX -= 2
    }
  }

  for (const [wx, wy, turn] of waypoints)
    go(wx, wy, turn)

  return pts.slice(1)
}

/** Base static cells on the main rail + compact 3x3 ring. */
const baseTrack = computed(() => {
  const list = Array.from({ length: cells }, (_, x) => ({ x, y: 0, base: columns.value.includes(x) ? 2 : 1 }))
  const at = ringAt.value
  if (at != null)
    list.push({ x: at + 2, y: 1, base: 1 }, { x: at + 2, y: 2, base: 1 }, { x: at + 1, y: 2, base: 1 }, { x: at, y: 2, base: 1 }, { x: at, y: 1, base: 1 })
  return list
})

const baseKeySet = computed(() => new Set(baseTrack.value.map(c => key(c.x, c.y))))

/** Grown snake body cells (`key -> { x, y, order }`). */
const snakeBody = ref<Map<string, { x: number, y: number, order: number }>>(new Map())

const allCells = computed(() => {
  const list: { x: number, y: number, base: number, snakeOrder?: number }[] = baseTrack.value.map(c => ({ ...c }))
  snakeBody.value.forEach((cell, k) => {
    if (!baseKeySet.value.has(k))
      list.push({ x: cell.x, y: cell.y, base: 1, snakeOrder: cell.order })
  })
  return list
})

const maxRow = computed(() => (laps === 'infinite' ? 11 : 3))

/** Finite route: along the rail, `laps` times round the base ring, then on to the gate. */
const finiteRoute = computed(() => {
  const at = ringAt.value
  const rail = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => key(from + i, 0))
  if (at == null)
    return rail(0, last)
  const ring = baseRing(at).map(c => key(c.x, c.y))
  const count = typeof laps === 'number' ? Math.max(1, laps) : 1
  const out = rail(0, at - 1)
  for (let i = 0; i < count; i++)
    out.push(...ring)
  out.push(...rail(at, last))
  return out
})

const heat = ref<Map<string, number>>(new Map())
const loopCount = ref(0)
const reachedGate = ref(false)
const motion = usePreferredReducedMotion()
let timer: ReturnType<typeof setTimeout> | undefined

function stop() {
  if (timer != null) {
    clearTimeout(timer)
    timer = undefined
  }
}

function setRestingState() {
  stop()
  const at = ringAt.value
  if (laps === 'infinite' && at != null) {
    const snake = buildSnake(at)
    const body = new Map<string, { x: number, y: number, order: number }>()
    snake.forEach((pt, idx) => body.set(key(pt.x, pt.y), { x: pt.x, y: pt.y, order: idx + 1 }))
    snakeBody.value = body
    loopCount.value = 19
    reachedGate.value = false
    const tip = snake.at(-1)!
    const prev = snake.at(-2)!
    heat.value = new Map([
      [key(tip.x, tip.y), 4],
      [key(prev.x, prev.y), 3],
    ])
  }
  else {
    snakeBody.value = new Map()
    loopCount.value = typeof laps === 'number' ? laps : 1
    reachedGate.value = true
    const tail = finiteRoute.value.slice(-2)
    heat.value = new Map(tail.map((cell, i) => [cell, i + 3]))
  }
}

function advanceHeat(cellKey: string) {
  const next = new Map<string, number>()
  heat.value.forEach((value, c) => value > 2 && next.set(c, value - 1))
  next.set(cellKey, 4)
  heat.value = next
}

function run() {
  stop()
  if (motion.value === 'reduce') {
    setRestingState()
    return
  }

  heat.value = new Map()
  snakeBody.value = new Map()
  loopCount.value = 0
  reachedGate.value = false

  const at = ringAt.value
  if (laps === 'infinite' && at != null) {
    const entry = Array.from({ length: at }, (_, i) => key(i, 0))
    const ring = baseRing(at).map(c => key(c.x, c.y))
    // 2 quick base ring laps, then exit at bottom-left `(at, 2)` into the growing snake!
    const ringSteps = [...ring, ...ring, ...ring.slice(0, 7)]
    const snake = buildSnake(at)

    let entryIdx = 0
    let ringIdx = 0
    let snakeIdx = 0
    let patrolling = false
    let patrolDir = -1

    const tick = () => {
      if (entryIdx < entry.length) {
        advanceHeat(entry[entryIdx]!)
        entryIdx++
        timer = setTimeout(tick, 45)
        return
      }

      if (ringIdx < ringSteps.length) {
        if (ringIdx % ring.length === 0)
          loopCount.value++
        advanceHeat(ringSteps[ringIdx]!)
        ringIdx++
        timer = setTimeout(tick, 58)
        return
      }

      if (!patrolling) {
        const pt = snake[snakeIdx]!
        const k = key(pt.x, pt.y)
        advanceHeat(k)
        const nextBody = new Map(snakeBody.value)
        nextBody.set(k, { x: pt.x, y: pt.y, order: snakeIdx + 1 })
        snakeBody.value = nextBody
        if (pt.turn)
          loopCount.value++
        snakeIdx++
        if (snakeIdx >= snake.length) {
          patrolling = true
          snakeIdx = snake.length - 1
          patrolDir = -1
        }
        const delay = Math.max(24, Math.round(52 - (snakeIdx / snake.length) * 26))
        timer = setTimeout(tick, delay)
        return
      }

      // Once the snake has overtaken the slide, keep pulsing back and forth along its body.
      snakeIdx += patrolDir
      if (snakeIdx <= 0) {
        snakeIdx = 0
        patrolDir = 1
        loopCount.value++
      }
      else if (snakeIdx >= snake.length - 1) {
        snakeIdx = snake.length - 1
        patrolDir = -1
        loopCount.value++
      }
      const pt = snake[snakeIdx]!
      advanceHeat(key(pt.x, pt.y))
      timer = setTimeout(tick, 24)
    }

    timer = setTimeout(tick, 300)
    return
  }

  const route = finiteRoute.value
  const ringEntryStart = at ?? 0
  const ringLen = at != null ? baseRing(at).length : 8
  const targetLaps = typeof laps === 'number' ? Math.max(1, laps) : 1
  const ringExitIdx = ringEntryStart + targetLaps * ringLen
  let step = 0

  const tick = () => {
    advanceHeat(route[step]!)
    if (at != null && step >= ringEntryStart && step < ringExitIdx && (step - ringEntryStart) % ringLen === 0)
      loopCount.value++
    step++
    if (step >= route.length) {
      reachedGate.value = true
      stop()
      return
    }
    const inRing = step >= ringEntryStart && step < ringExitIdx
    timer = setTimeout(tick, inRing ? 75 : 80)
  }

  timer = setTimeout(tick, 300)
}

onMounted(run)
watch(() => laps, run)
onBeforeUnmount(stop)

const spiraling = computed(() => laps === 'infinite' && loopCount.value > 3)
const density = (cell: { x: number, y: number, base: number }) => Math.max(cell.base, heat.value.get(key(cell.x, cell.y)) ?? 0)

function cellKind(cell: { x: number, y: number, snakeOrder?: number }) {
  if (laps !== 'infinite')
    return 'normal'
  const h = heat.value.get(key(cell.x, cell.y)) ?? 0
  if (h === 4 && (spiraling.value || cell.snakeOrder != null))
    return 'snake-head'
  if (h === 3 && (spiraling.value || cell.snakeOrder != null))
    return 'snake-neck'
  if (cell.snakeOrder != null)
    return cell.snakeOrder > 14 ? 'snake-red' : 'snake-violet'
  return 'normal'
}

function span(index: number) {
  if (index === stations.length - 1)
    return `${endFrom + 1} / -1`
  const to = index === stations.length - 2 ? endFrom : columns.value[index + 1]!
  return `${columns.value[index]! + 1} / ${to + 1}`
}
</script>

<template>
  <figure
    class="rail"
    :data-infinite="laps === 'infinite' || undefined"
    :aria-label="label"
    :style="{ '--cells': cells, '--grid-rows': maxRow }"
  >
    <template v-for="(station, index) in stations" :key="station.title">
      <div
        class="station deck-rise"
        :data-owner="station.owner ?? 'factory'"
        :data-end="index === stations.length - 1 || undefined"
        :style="{ 'gridColumn': span(index), '--i': index }"
      >
        <strong class="deck-card-title">{{ station.title }}</strong>
        <span v-if="station.detail" class="deck-label">{{ station.detail }}</span>
      </div>
      <DeckStat
        v-if="station.stat"
        class="stat deck-rise"
        size="sm"
        :value="station.stat.value"
        :data-end="index === stations.length - 1 || undefined"
        :style="{ 'gridColumn': span(index), '--i': index + 1 }"
      >
        {{ station.stat.label }}
      </DeckStat>
    </template>

    <span
      v-for="cell in allCells"
      :key="key(cell.x, cell.y)"
      class="cell"
      :class="[
        cellKind(cell) === 'normal' || cellKind(cell) === 'snake-violet' ? 'deck-tex' : cellKind(cell),
      ]"
      :data-d="cellKind(cell) === 'normal' ? (density(cell) < 4 ? density(cell) : undefined) : (cellKind(cell) === 'snake-violet' ? 3 : undefined)"
      :style="{ gridColumn: cell.x + 1, gridRow: cell.y + 2 }"
      aria-hidden="true"
    />
    <span class="gate" :data-hit="reachedGate || undefined" aria-hidden="true" />

    <div
      v-if="showCounter && ringAt != null"
      class="loop-readout"
      :data-spiral="spiraling || undefined"
      :data-capped="reachedGate && typeof laps === 'number' || undefined"
      :style="{ gridColumn: '1 / span 18', gridRow: maxRow + 2 }"
    >
      <template v-if="laps === 'infinite'">
        <b class="deck-fig">{{ loopCount }}</b>
        <span>{{ loopCount === 1 ? 'loop' : 'loops' }} · uncapped</span>
      </template>
      <template v-else>
        <b class="deck-fig">{{ loopCount }} / {{ laps }}</b>
        <span>{{ reachedGate ? 'handed to human' : `max ${laps} loops` }}</span>
      </template>
    </div>
  </figure>
</template>

<style scoped>
.rail {
  --cell: 42px;
  --gap: 7px;
  display: grid;
  grid-template-columns: repeat(var(--cells), var(--cell)) 10px;
  grid-template-rows: auto repeat(var(--grid-rows, 3), var(--cell)) auto;
  gap: var(--gap);
  justify-content: space-between;
  margin: 0;
}

.rail[data-infinite] {
  --cell: 34px;
  --gap: 6px;
}

.station {
  display: grid;
  grid-row: 1;
  align-content: end;
  gap: var(--deck-s-1);
  margin-bottom: var(--deck-s-4);
  padding-left: var(--deck-s-3);
  border-left: 2px solid var(--tone);
}

.station[data-end] {
  justify-items: end;
  padding-right: var(--deck-s-3);
  padding-left: 0;
  border-right: 2px solid var(--tone);
  border-left: 0;
  text-align: right;
}

.station[data-owner='human'] .deck-card-title {
  color: var(--tone);
}

.stat {
  grid-row: 5;
  margin-top: var(--deck-s-4);
}

.stat[data-end] {
  justify-items: end;
  text-align: right;
}

.cell {
  display: block;
}

.snake-red {
  background: color-mix(in oklab, var(--deck-fail) 45%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--deck-fail) 75%, transparent);
}

.snake-neck {
  background: color-mix(in oklab, var(--deck-fail) 82%, transparent);
}

.snake-head {
  background: var(--deck-fail);
  box-shadow: 0 0 0 2px var(--ui-text-highlighted);
}

/* The gate: flat amber, across the rail, where the item stops. */
.gate {
  grid-row: 2;
  grid-column: -2;
  align-self: center;
  height: calc(var(--cell) + var(--deck-s-5));
  background: var(--deck-human);
}

.loop-readout {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
  margin-top: var(--deck-s-4);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  white-space: nowrap;
}

.loop-readout b {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-card);
  line-height: 1;
}

.loop-readout[data-spiral] b,
.loop-readout[data-spiral] span {
  color: var(--deck-fail);
}

.loop-readout[data-capped] b,
.loop-readout[data-capped] span {
  color: var(--deck-human);
}
</style>
