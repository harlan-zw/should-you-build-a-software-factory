<script setup lang="ts">
import type { Era, FlowMonth } from '#shared/work-flow'
import { eras as allEras, eraAverage, flowMonths, merged, resolveHours, workIn } from '#shared/work-flow'

/**
 * Work in against work out, by month, for the repositories I maintain (EVIDENCE.md, pr-flow).
 * `until` is the last month shown. The talk reveals one era at a time, so each row scales to
 * the months on screen: every new era dwarfs the one before it.
 */
const { until } = defineProps<{ until: string }>()

type Month = FlowMonth
const months = flowMonths.filter(month => month.month <= until)

/** Chart geometry in viewBox units. Rows share one month axis; each row has its own scale. */
const width = 1696
const left = 120
const right = 1500
const rowHeight = 150
const rowGap = 92
const rowLabelSpace = 44
const step = (right - left) / months.length
const barWidth = step * 0.62

/** Skills arrived in January 2026 (EVIDENCE.md E33). The factory's first PR merged on 15 August 2026. */
const factoryMonth = '2026-08'
const markers = [
  { label: 'Skills', month: '2026-01' },
  { label: 'Factory', month: factoryMonth },
]

/** Each era's average line shows once the era's last month is on screen. */
const eras = (Object.keys(allEras) as Era[])
  .map(key => ({ key, ...allEras[key] }))
  .filter(era => era.to <= until)

/** Rounds a row's peak up to 1, 2 or 5 times a power of ten, so its scale reads as a plain number. */
function niceMax(value: number) {
  const power = 10 ** Math.floor(Math.log10(value))
  return [1, 2, 5, 10].map(factor => factor * power).find(candidate => candidate >= value)!
}

function x(index: number) {
  return left + step * index + step / 2
}
const monthIndex = (month: string) => months.findIndex(entry => entry.month === month)

const count = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 0 })
const hours = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 1 })

const rows = [
  { label: 'Work in: issues and PRs from other people, a month', value: workIn, kind: 'bars' as const, tone: () => 'neutral', format: (value: number) => count.format(value) },
  { label: 'PRs merged a month', value: merged, kind: 'bars' as const, tone: (month: Month) => month.month >= factoryMonth ? 'factory' : 'human', format: (value: number) => count.format(value) },
  { label: 'Median hours from open to merged or closed', value: resolveHours, kind: 'line' as const, tone: () => 'neutral', format: (value: number) => `${hours.format(value)}h` },
].map((row, rowIndex) => {
  const top = rowLabelSpace + rowIndex * (rowHeight + rowGap)
  const baseline = top + rowHeight
  const values = months.map(row.value)
  const max = niceMax(Math.max(...values))
  const y = (value: number) => baseline - (value / max) * rowHeight
  const lastEra = eras.at(-1)!.key
  return {
    ...row,
    top,
    baseline,
    axis: [0, max / 2, max].map(value => ({ value, y: y(value), label: row.format(value) })),
    points: months.map((month, index) => ({ x: x(index), y: y(values[index]!), tone: row.tone(month) })),
    averages: eras.map((era) => {
      const value = eraAverage(era.key, row.value, months)
      const x1 = x(monthIndex(era.from)) - step / 2
      const x2 = x(monthIndex(era.to)) + step / 2
      /** The newest era labels past the last month. Older ones label where their row is quiet: the end for bars, the start for the line. */
      const place = era.key === lastEra
        ? { labelX: x2 + 14, anchor: 'start' }
        : row.kind === 'line' ? { labelX: x1 + 8, anchor: 'start' } : { labelX: x2 - 8, anchor: 'end' }
      return { key: era.key, x1, x2, y: y(value), label: `avg ${row.format(value)}`, ...place }
    }),
  }
})

const height = rows.at(-1)!.baseline + 56
const line = (points: { x: number, y: number }[]) => points.map((point, index) => `${index ? 'L' : 'M'}${point.x},${point.y}`).join(' ')

const ticks = months
  .map((month, index) => ({ month: month.month, x: x(index) }))
  .filter(tick => tick.month.endsWith('-01') || tick.month.endsWith('-07') || tick.month === months.at(-1)!.month)
  .map(tick => ({ ...tick, label: new Date(`${tick.month}-01T00:00:00Z`).toLocaleString('en-AU', { month: 'short', year: 'numeric', timeZone: 'UTC' }) }))

const markerLines = markers
  .filter(marker => monthIndex(marker.month) >= 0)
  .map(marker => ({ ...marker, x: x(monthIndex(marker.month)) - step / 2 }))
</script>

<template>
  <figure class="flow deck-chart deck-rise">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="`Monthly work in, PRs merged and median hours to resolve, ${ticks[0]!.label} to ${ticks.at(-1)!.label}, with each era's average.`">
      <g v-for="row in rows" :key="row.label">
        <text class="row-label" :x="left" :y="row.top - 22">{{ row.label }}</text>
        <g v-for="tick in row.axis" :key="tick.value">
          <line class="grid" :class="{ base: tick.value === 0 }" :x1="left" :x2="right" :y1="tick.y" :y2="tick.y" />
          <text class="axis-label" :x="left - 14" :y="tick.y" text-anchor="end" dominant-baseline="middle">{{ tick.label }}</text>
        </g>
        <template v-if="row.kind === 'bars'">
          <rect v-for="(point, index) in row.points" :key="index" class="bar" :data-owner="point.tone" :x="point.x - barWidth / 2" :y="point.y" :width="barWidth" :height="row.baseline - point.y" rx="3" />
        </template>
        <template v-else>
          <path class="line" :d="line(row.points)" />
          <circle v-for="(point, index) in row.points" :key="index" class="dot" :cx="point.x" :cy="point.y" r="6" />
        </template>
        <g v-for="average in row.averages" :key="average.key" class="average">
          <line :x1="average.x1" :x2="average.x2" :y1="average.y" :y2="average.y" />
          <text :x="average.labelX" :y="average.y - 12" :text-anchor="average.anchor">{{ average.label }}</text>
        </g>
      </g>
      <g v-for="marker in markerLines" :key="marker.label">
        <line class="marker" :x1="marker.x" :x2="marker.x" :y1="rows[0]!.top - 8" :y2="rows.at(-1)!.baseline" />
        <text class="marker-label" :x="marker.x + 10" :y="rows[0]!.top + 14">{{ marker.label }}</text>
      </g>
      <text v-for="tick in ticks" :key="tick.month" class="tick" :x="tick.x" :y="height - 8" text-anchor="middle">{{ tick.label }}</text>
    </svg>
  </figure>
</template>

<style scoped>
.flow {
  margin: 0;
}

.flow svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.row-label {
  fill: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 620;
}

.grid {
  stroke: var(--ui-border);
  stroke-width: 1;
}

.grid.base {
  stroke: var(--ui-border-accented);
}

.axis-label {
  fill: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 20px;
}

.bar {
  fill: var(--ui-text-toned);
}

.bar[data-owner='human'],
.bar[data-owner='factory'] {
  fill: var(--tone);
}

.line {
  fill: none;
  stroke: var(--ui-text-highlighted);
  stroke-width: 3;
  stroke-linejoin: round;
}

.dot {
  fill: var(--ui-text-highlighted);
}

/* Era averages: the numbers behind each slide's heading. */
.average line {
  stroke: var(--ui-text-highlighted);
  stroke-width: 3;
}

.average text {
  fill: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 600;
  paint-order: stroke;
  stroke: var(--ui-bg);
  stroke-width: 6px;
}

.marker {
  stroke: var(--ui-text-dimmed);
  stroke-width: 2;
  stroke-dasharray: 6 8;
}

.marker-label {
  fill: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
}

.tick {
  fill: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 20px;
}
</style>
