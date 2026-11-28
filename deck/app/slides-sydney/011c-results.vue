<script setup lang="ts">
import { defineSlide } from '#imports'
import dashboard from '../../../data/factory/sydney-nov20-dashboard.json'
import snapshot from '../../../data/factory/sydney-results.json'

const number = new Intl.NumberFormat('en-AU')
const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const dashboardDates = [dashboard.fromDate, dashboard.toDate].map(value => date.format(new Date(value))).join(' to ')

const prDays = snapshot.pullRequestsByDay
const opened = prDays.reduce((sum, day) => sum + day.opened, 0)
const merged = prDays.reduce((sum, day) => sum + day.merged, 0)
const axes = { left: 60, right: 980, top: 14, bottom: 298, max: 600 }
const y = (count: number) => axes.bottom - count / axes.max * (axes.bottom - axes.top)
const x = (index: number) => axes.left + index / (prDays.length - 1) * (axes.right - axes.left)
const dateTicks = [
  { date: '2026-08-15', label: '15 Aug' },
  { date: '2026-09-01', label: '1 Sep' },
  { date: '2026-10-01', label: '1 Oct' },
  { date: '2026-11-01', label: '1 Nov' },
  { date: '2026-11-19', label: '19 Nov' },
].map(tick => ({ ...tick, x: x(prDays.findIndex(day => day.date === tick.date)) }))
const ticks = [0, 200, 400, 600]
const prSeries = [
  { kind: 'opened', label: 'PR openings', total: opened, color: 'var(--ui-color-primary-300)' },
  { kind: 'merged', label: 'Confirmed merges', total: merged, color: 'var(--ui-color-warning-300)' },
] as const
const plottedSeries = prSeries.map((series) => {
  let count = 0
  const points = prDays.map((day, index) => {
    count += day[series.kind]
    return `${x(index)},${y(count)}`
  })
  return { ...series, points: points.join(' ') }
})

const metrics = [
  { label: 'Fixes pushed after Review', days: dashboard.daily.reviewFixes },
  { label: 'Conflicts resolved', days: dashboard.daily.conflictResolutions },
  { label: 'Review findings', days: dashboard.daily.reviewFindings },
].map(({ label, days }) => {
  const peak = Math.max(...days)
  return {
    label,
    total: days.reduce((sum, count) => sum + count, 0),
    points: days.map((count, index) => `${2 + 176 * index / (days.length - 1)},${38 - 36 * count / peak}`).join(' '),
  }
})

defineSlide({
  title: '509 confirmed merges since August',
  chapter: 'How it went',
  loop: 'review',
  notes: `2:50 → 3:30

Trace the merge line, then point to the Repair and conflict totals.

Say
The Journal confirmed five hundred and nine merges. The factory pushed over nine hundred fixes after Review and resolved over three hundred conflicts. What work did that take off my plate?

If asked
The chart uses the 15 August to 19 November UTC Journal snapshot. 546 of its 584 openings had a matched PR number. The 23 August to 20 November dashboard export shows 697 PRs changed, 584 openings, 6,812 Review runs, and 2,443 findings. One PR can need several fixes. The small lines show daily counts with their own scales. Fixes and findings peak on 22 September. Conflict resolutions peak on 9 September.

Sources
Harlan GitHub Agent dashboard export and recorded PR Revisions.`,
})
</script>

<template>
  <DeckHeading size="md">
    {{ number.format(merged) }} confirmed merges since August
  </DeckHeading>
  <div class="mx-auto grid w-full max-w-[1560px] grid-cols-[1.9fr_1fr] items-center gap-10">
    <figure class="m-0 min-w-0">
      <figcaption class="mb-5 flex items-baseline gap-7 text-[29px]">
        <span v-for="series in plottedSeries" :key="series.kind" class="flex items-baseline gap-3">
          <span class="font-mono text-[38px] font-semibold leading-none" :style="{ color: series.color }">{{ number.format(series.total) }}</span>
          <span>{{ series.label }}</span>
        </span>
      </figcaption>
      <svg viewBox="0 0 1000 344" class="block w-full overflow-visible" role="img" aria-label="Cumulative PR openings and confirmed merges from 15 August to 19 November 2026">
        <g v-for="tick in ticks" :key="tick" class="axis-text">
          <line :x1="axes.left" :x2="axes.right" :y1="y(tick)" :y2="y(tick)" class="axis-line" />
          <text :x="axes.left - 13" :y="y(tick) + 7" text-anchor="end">{{ tick }}</text>
        </g>
        <text v-for="tick in dateTicks" :key="tick.date" :x="tick.x" y="332" text-anchor="middle" class="axis-text">{{ tick.label }}</text>
        <g v-for="series in plottedSeries" :key="series.kind">
          <polyline :points="series.points" :stroke="series.color" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          <circle :cx="axes.right" :cy="y(series.total)" r="7" :fill="series.color" />
        </g>
      </svg>
      <p class="mb-0 mt-4 text-[25px] text-toned">
        Cumulative · 15 Aug to 19 Nov · UTC
      </p>
    </figure>
    <figure class="m-0 min-w-0 border-l border-default pl-8">
      <figcaption class="text-[25px] text-toned">
        Dashboard · {{ dashboardDates }}
      </figcaption>
      <dl class="m-0 divide-y divide-default">
        <div v-for="metric in metrics" :key="metric.label" class="grid gap-2 py-4">
          <dt class="text-[28px] text-toned">
            {{ metric.label }}
          </dt>
          <dd class="flex items-end justify-between gap-5 font-mono text-[50px] font-semibold leading-none text-highlighted">
            {{ number.format(metric.total) }}
            <svg viewBox="0 0 180 40" class="mb-1 w-[38%] text-primary" aria-hidden="true">
              <polyline :points="metric.points" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none" />
            </svg>
          </dd>
        </div>
      </dl>
      <p class="mb-0 text-[22px] text-toned">
        Daily trends · separate scales
      </p>
    </figure>
  </div>
</template>

<style scoped>
.axis-text { fill: var(--ui-text-toned); font: 25px var(--font-mono); }
.axis-line { stroke: var(--ui-border); stroke-width: 1; }
</style>
