<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const number = new Intl.NumberFormat('en-AU')
const days = snapshot.days
const last = days.at(-1)!

const plot = { left: 64, right: 1000, top: 20, bottom: 540, max: 650 }
const x = (index: number) => plot.left + index / (days.length - 1) * (plot.right - plot.left)
const y = (count: number) => plot.bottom - count / plot.max * (plot.bottom - plot.top)

function cumulative(key: 'opened' | 'merged') {
  let total = 0
  return days.map((day) => {
    total += day[key]
    return total
  })
}

const series = [
  { key: 'opened', label: 'opened', values: cumulative('opened'), color: 'var(--deck-factory)' },
  { key: 'merged', label: 'merged', values: cumulative('merged'), color: 'var(--deck-human)' },
] as const
const lines = series.map(s => ({
  ...s,
  total: s.values.at(-1)!,
  points: s.values.map((value, index) => `${x(index)},${y(value)}`).join(' '),
}))
const mergedArea = `${plot.left},${plot.bottom} ${lines[1]!.points} ${plot.right},${plot.bottom}`

const dateLabel = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const dateTicks = ['2026-08-15', '2026-09-01', '2026-10-01', '2026-11-01', last.date].map(date => ({
  date,
  x: x(days.findIndex(day => day.date === date)),
  label: dateLabel.format(new Date(date)),
}))
const countTicks = [0, 200, 400, 600]

const daily = [
  { label: 'Fixes pushed after Review', total: snapshot.stats.fixCommits, values: days.map(day => day.fixCommits) },
  { label: 'Conflicts resolved', total: snapshot.stats.conflictResolutions, values: days.map(day => day.conflictResolutions) },
  { label: 'Review findings', total: snapshot.stats.reviewFindings, values: days.map(day => day.reviewFindings) },
]

defineSlide({
  title: '531 confirmed merges since August',
  chapter: 'What I bought',
  loop: 'review',
  notes: `2:55 → 3:35

Trace the merge line, then point to the three daily totals.

Say
My factory records confirmed five hundred and thirty-one merges. The factory pushed over a thousand fixes after Review and resolved nearly four hundred conflicts. What work did that take off my plate?

If asked
Everything on this slide reads one snapshot: 15 August to 23 November 2026, UTC, read from the Journal and Stats on 24 November. 571 of the 609 openings had a matched PR number. Stats counts 760 PRs changed, 7,649 Review runs, and 2,759 findings. One PR can need several fixes. Each small chart shows daily counts on its own scale. Fixes and findings peak on 23 September. Conflict resolutions peak on 9 September.

Sources
data/factory/agent-2026-11-24.json. Harlan GitHub Agent Journal and Stats.`,
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ number.format(snapshot.pullRequests.merged) }}</em> confirmed merges since August
  </DeckHeading>
  <div class="results">
    <figure class="m-0 min-w-0 deck-rise">
      <svg viewBox="0 0 1180 590" class="deck-chart block w-full overflow-visible" role="img" :aria-label="`Cumulative factory pull requests from 15 August to ${dateTicks.at(-1)!.label} 2026: ${lines[0]!.total} opened and ${lines[1]!.total} merged`">
        <g v-for="tick in countTicks" :key="tick">
          <line :x1="plot.left" :x2="plot.right" :y1="y(tick)" :y2="y(tick)" class="deck-grid" />
          <text :x="plot.left - 16" :y="y(tick) + 8" text-anchor="end">{{ tick }}</text>
        </g>
        <text v-for="tick in dateTicks" :key="tick.date" :x="tick.x" y="584" text-anchor="middle">{{ tick.label }}</text>
        <defs>
          <linearGradient id="merged-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stop-color="var(--deck-human)" stop-opacity="0.28" />
            <stop offset="1" stop-color="var(--deck-human)" stop-opacity="0" />
          </linearGradient>
        </defs>
        <polygon :points="mergedArea" fill="url(#merged-area)" class="deck-fade" />
        <g v-for="(line, index) in lines" :key="line.key">
          <polyline :points="line.points" :stroke="line.color" pathLength="1" class="deck-draw" :style="{ '--i': index }" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          <circle :cx="plot.right" :cy="y(line.total)" r="8" :fill="line.color" class="deck-fade" :style="{ '--i': index + 8 }" />
          <text :x="plot.right + 22" :y="y(line.total) + 12" class="end-label deck-fade" :style="{ '--i': index + 8, 'fill': line.color }">
            <tspan class="end-value">{{ number.format(line.total) }}</tspan> {{ line.label }}
          </text>
        </g>
      </svg>
    </figure>
    <div class="daily">
      <p class="deck-source">
        Daily · each on its own scale
      </p>
      <dl class="m-0 grid gap-9">
        <div v-for="(metric, index) in daily" :key="metric.label" class="grid gap-3 deck-rise" :style="{ '--i': index + 2 }">
          <dt class="deck-label">
            {{ metric.label }}
          </dt>
          <dd class="flex items-end gap-6">
            <span class="deck-num text-[56px]">{{ number.format(metric.total) }}</span>
            <DeckSpark :values="metric.values" :height="52" class="flex-1" />
          </dd>
        </div>
      </dl>
    </div>
  </div>
  <p class="deck-source mt-10 deck-rise" :style="{ '--i': 6 }">
    Harlan GitHub Agent Journal and Stats · 15 Aug to {{ dateTicks.at(-1)!.label }} 2026, UTC · read 24 Nov
  </p>
</template>

<style scoped>
.results {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 470px;
  align-items: center;
  gap: 72px;
}

.daily {
  display: grid;
  gap: 28px;
  padding-left: 56px;
  border-left: 1px solid var(--ui-border);
}

.deck-chart .end-label {
  font-family: var(--font-sans);
  font-size: 30px;
}

.deck-chart .end-value {
  font-family: var(--font-mono);
  font-size: 40px;
  font-weight: 600;
}
</style>
