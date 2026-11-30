<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { usePreferredReducedMotion } from '@vueuse/core'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

export interface DeckRailStation {
  title: string
  detail?: string
  owner?: Owner
  /** A measured count for this station, with its own unit. */
  stat?: { value: string, label: string }
  /** Work laps a small ring of cells here once before it moves on. */
  loop?: boolean
}

/**
 * The pipeline as one rail of cells. A single work item steps along it one
 * cell at a time, laps the ring once, and stops at the flat amber gate where a
 * person decides. At rest the item already waits at the gate, so the whole
 * design reads without motion.
 */
const { stations, label, cells = 32 } = defineProps<{
  stations: DeckRailStation[]
  label: string
  cells?: number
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

/** Every cell on the rail and the ring, with its resting ░ ▒ density. */
const track = computed(() => {
  const list = Array.from({ length: cells }, (_, x) => ({ x, y: 0, base: columns.value.includes(x) ? 2 : 1 }))
  const at = ringAt.value
  if (at != null)
    list.push({ x: at + 2, y: 1, base: 1 }, { x: at + 2, y: 2, base: 1 }, { x: at + 1, y: 2, base: 1 }, { x: at, y: 2, base: 1 }, { x: at, y: 1, base: 1 })
  return list
})

/** The item's route: along the rail, once round the ring, then on to the gate. */
const route = computed(() => {
  const at = ringAt.value
  const rail = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => key(from + i, 0))
  if (at == null)
    return rail(0, last)
  return [
    ...rail(0, at + 2),
    key(at + 2, 1),
    key(at + 2, 2),
    key(at + 1, 2),
    key(at, 2),
    key(at, 1),
    ...rail(at, last),
  ]
})

/** Heat is the item and its trail: 4 is the item, 3 is the cell it just left. */
function restingHeat() {
  const tail = route.value.slice(-2)
  return new Map(tail.map((cell, i) => [cell, i + 3]))
}

const heat = ref(restingHeat())
const motion = usePreferredReducedMotion()
let timer: ReturnType<typeof setInterval> | undefined
let start: ReturnType<typeof setTimeout> | undefined

function stop() {
  clearInterval(timer)
  clearTimeout(start)
  timer = undefined
}

function run() {
  stop()
  let step = -1
  heat.value = new Map()
  start = setTimeout(() => {
    timer = setInterval(() => {
      step++
      const next = new Map<string, number>()
      heat.value.forEach((value, cell) => value > 3 && next.set(cell, value - 1))
      next.set(route.value[step]!, 4)
      heat.value = next
      if (step >= route.value.length - 1)
        stop()
    }, 110)
  }, 700)
}

onMounted(() => {
  if (motion.value !== 'reduce')
    run()
})
onBeforeUnmount(stop)

const density = (cell: { x: number, y: number, base: number }) => Math.max(cell.base, heat.value.get(key(cell.x, cell.y)) ?? 0)

function span(index: number) {
  if (index === stations.length - 1)
    return `${endFrom + 1} / -1`
  const to = index === stations.length - 2 ? endFrom : columns.value[index + 1]!
  return `${columns.value[index]! + 1} / ${to + 1}`
}
</script>

<template>
  <figure class="rail" :aria-label="label" :style="{ '--cells': cells }">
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
      v-for="cell in track"
      :key="key(cell.x, cell.y)"
      class="cell deck-tex"
      :data-d="density(cell) < 4 ? density(cell) : undefined"
      :style="{ gridColumn: cell.x + 1, gridRow: cell.y + 2 }"
      aria-hidden="true"
    />
    <span class="gate" aria-hidden="true" />
  </figure>
</template>

<style scoped>
.rail {
  --cell: 44px;
  --gap: var(--deck-s-1);
  display: grid;
  grid-template-columns: repeat(var(--cells), var(--cell)) 10px;
  grid-template-rows: auto repeat(3, var(--cell)) auto;
  gap: var(--gap);
  justify-content: space-between;
  margin: 0;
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

/* The gate: flat amber, across the rail, where the item stops. */
.gate {
  grid-row: 2;
  grid-column: -2;
  align-self: center;
  height: calc(var(--cell) + var(--deck-s-5));
  background: var(--deck-human);
}
</style>
