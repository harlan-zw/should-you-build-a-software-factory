<script setup lang="ts">
import { defineSlide } from '#imports'
import flow from '../../../data/github/pr-flow-2026-11.json'

const months = flow.months

/** Chart geometry in viewBox units. Rows share one month axis; each row has its own scale. */
const width = 1696
const left = 300
const right = 1560
const rowHeight = 170
const rowGap = 48
const step = (right - left) / months.length
const barWidth = step * 0.62

/** The factory's first PR merged on 15 August 2026; skills arrived in January 2026 (EVIDENCE.md E33). */
const factoryMonth = '2026-08'
const markers = [
  { label: 'Skills', month: '2026-01' },
  { label: 'Factory', month: factoryMonth },
]

/** Before any automation (2025) against the factory's full months (September to November 2026). */
function monthlyAverage(from: string, to: string, value: (month: typeof months[number]) => number) {
  const span = months.filter(month => month.month >= from && month.month <= to)
  return span.reduce((sum, month) => sum + value(month), 0) / span.length
}
const workIn = (month: typeof months[number]) => month.issuesOpened + month.outsidePrsOpened
const merged = (month: typeof months[number]) => month.merged.mine + month.merged.factory + month.merged.outside
const growth = {
  workIn: Math.round(monthlyAverage('2026-09', '2026-11', workIn) / monthlyAverage('2025-01', '2025-12', workIn)),
  merged: Math.round(monthlyAverage('2026-09', '2026-11', merged) / monthlyAverage('2025-01', '2025-12', merged)),
}

function x(index: number) {
  return left + step * index + step / 2
}

const rows = [
  {
    label: 'Work in',
    values: months.map(workIn),
    kind: 'bars' as const,
    tone: () => 'neutral',
  },
  {
    label: 'PRs merged',
    values: months.map(merged),
    kind: 'bars' as const,
    tone: (index: number) => months[index]!.month >= factoryMonth ? 'factory' : 'human',
  },
  {
    label: 'Hours to resolve',
    values: months.map(month => month.resolveHours.all.median ?? 0),
    kind: 'line' as const,
    unit: 'h',
    tone: () => 'neutral',
  },
].map((row, rowIndex) => {
  const top = rowIndex * (rowHeight + rowGap)
  const max = Math.max(...row.values)
  const y = (value: number) => top + rowHeight - (value / max) * rowHeight
  return {
    ...row,
    top,
    baseline: top + rowHeight,
    last: row.values.at(-1)!,
    points: row.values.map((value, index) => ({ x: x(index), y: y(value), value, tone: row.tone(index) })),
  }
})

const height = rows.at(-1)!.baseline + 56
const line = (points: { x: number, y: number }[]) => points.map((point, index) => `${index ? 'L' : 'M'}${point.x},${point.y}`).join(' ')

const ticks = months
  .map((month, index) => ({ month: month.month, x: x(index) }))
  .filter(tick => tick.month.endsWith('-01') || tick.month === months.at(-1)!.month)
  .map(tick => ({ ...tick, label: new Date(`${tick.month}-01T00:00:00Z`).toLocaleString('en-AU', { month: 'short', year: 'numeric', timeZone: 'UTC' }) }))

const markerLines = markers.map(marker => ({ ...marker, x: x(months.findIndex(month => month.month === marker.month)) - step / 2 }))
const format = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 1 })

defineSlide({
  title: '3× more work in, 67× more merged',
  chapter: 'Why',
  notes: `1:15 → 1:35

Read the rows top to bottom. Point to the Skills line, then the Factory line. The multiples compare 2025 with September to November 2026, per month: work in 39 to 105, merged 18 to 1,235.

Say
This is the work that comes to me, and what I get out. The top row is issues and pull requests from other people. It grew. The middle row is what I merge. Skills lifted it, and the factory took it off the chart. The bottom row is how long a PR stays open before it's merged or closed. In 2025 it was sixteen hours. Now it's under one.

If asked
Public repositories I maintain: my own, nuxt-modules, Unhead and skilld.dev. The Nuxt team's nuxt/ repositories are left out. Work in counts only other people: my own and the factory's issues do not count, because the factory's routines file many issues themselves. Automation bots like Renovate are left out everywhere. Merged PRs include mine, the factory's and other people's; until September the factory opened PRs as me, so the colour marks the time, not the author. Hours to resolve is the median for PRs closed that month. The mean swings with sweeps of old PRs, so the median reads truer: the mean went from 67 hours in 2025 to 24 hours in September to November 2026. PRs from other people did not get faster: in 2025 their monthly median was usually under 12 hours; from September to November 2026 it was 18 to 37 hours.

Sources
data/github/pr-flow-2026-11.json and scripts/refresh-pr-flow.ts. GitHub GraphQL search, read 1 December 2026.`,
})
</script>

<template>
  <DeckHeading size="md">
    {{ growth.workIn }}× more work in, {{ growth.merged }}× more merged
  </DeckHeading>
  <figure class="flow deck-chart deck-rise">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="`Monthly work in, PRs merged and hours to resolve, ${ticks[0]!.label} to ${ticks.at(-1)!.label}.`">
      <g v-for="row in rows" :key="row.label">
        <text class="row-label" :x="0" :y="row.baseline - rowHeight / 2" dominant-baseline="middle">{{ row.label }}</text>
        <line class="base" :x1="left" :x2="right" :y1="row.baseline" :y2="row.baseline" />
        <template v-if="row.kind === 'bars'">
          <rect v-for="(point, index) in row.points" :key="index" class="bar" :data-owner="point.tone" :x="point.x - barWidth / 2" :y="point.y" :width="barWidth" :height="row.baseline - point.y" rx="3" />
        </template>
        <template v-else>
          <path class="line" :d="line(row.points)" />
          <circle v-for="(point, index) in row.points" :key="index" class="dot" :cx="point.x" :cy="point.y" r="6" />
        </template>
        <text class="row-value" :x="width" :y="row.baseline - rowHeight / 2" text-anchor="end" dominant-baseline="middle">{{ format.format(row.last) }}{{ 'unit' in row ? row.unit : '' }}</text>
      </g>
      <g v-for="marker in markerLines" :key="marker.label">
        <line class="marker" :x1="marker.x" :x2="marker.x" :y1="-8" :y2="rows.at(-1)!.baseline" />
        <text class="marker-label" :x="marker.x + 10" :y="12">{{ marker.label }}</text>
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
  font-size: 34px;
  font-weight: 620;
}

.row-value {
  fill: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: var(--wght-title);
}

.base {
  stroke: var(--ui-border-accented);
  stroke-width: 1;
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
