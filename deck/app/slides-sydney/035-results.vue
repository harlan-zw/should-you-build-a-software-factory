<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const number = new Intl.NumberFormat('en-AU')
const days = snapshot.days
const last = days.at(-1)!

/** Seven-day columns from 15 August. The last column holds the three days left over. */
const week = 7
function weekly(key: 'merged') {
  return Array.from({ length: Math.ceil(days.length / week) }, (_, index) => days.slice(index * week, index * week + week).reduce((total, day) => total + day[key], 0))
}
const merges = weekly('merged')
const perCell = 10
const totals = {
  opened: days.reduce((total, day) => total + day.opened, 0),
  merged: days.reduce((total, day) => total + day.merged, 0),
}

const dateLabel = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const dateTicks = ['2026-08-15', '2026-10-01', '2026-11-01', last.date].map(date => ({
  date,
  index: Math.floor(days.findIndex(day => day.date === date) / week),
  label: dateLabel.format(new Date(date)),
}))

const daily = [
  { label: 'Fixes pushed after Review', total: snapshot.stats.fixCommits, values: days.map(day => day.fixCommits) },
  { label: 'Conflicts resolved', total: snapshot.stats.conflictResolutions, values: days.map(day => day.conflictResolutions) },
  { label: 'Blocking findings, per Review run', total: snapshot.stats.reviewFindings, values: days.map(day => day.reviewFindings) },
]
/** Each small chart fills the same height: its own peak sets its own scale. */
const dailyRows = 16

defineSlide({
  title: '531 confirmed merges since August',
  chapter: 'What I bought',
  loop: 'review',
  notes: `6:50 → 7:30

Sweep across the weekly columns, then point to the three daily totals.

Say
My factory records confirmed five hundred and thirty-one merges. The factory pushed over a thousand fixes after Review and resolved nearly four hundred conflicts. What work did that take off my plate?

If asked
Everything on this slide reads one snapshot: 15 August to 23 November 2026, UTC, read from the Journal and Stats on 24 November. 571 of the 609 openings had a matched PR number. Stats counts 760 PRs changed, 7,649 Review runs, and 2,759 blocking findings. That findings count adds up each Review run, so a finding that survives a re-Review counts again. The 10,249 on the "94% of findings" slide counts every scored finding once per PR, from 29 September. One PR can need several fixes. Each small chart shows daily counts on its own scale. Fixes and findings peak on 23 September. Conflict resolutions peak on 9 September.

Sources
data/factory/agent-2026-11-24.json and EVIDENCE.md E22. Harlan GitHub Agent Journal and Stats.`,
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ number.format(snapshot.pullRequests.merged) }}</em> confirmed merges since August
  </DeckHeading>
  <div class="results">
    <div class="merges deck-rise">
      <p class="deck-eyebrow">
        Merged per week
      </p>
      <DeckCellHistogram
        class="weekly"
        :values="merges"
        :per="perCell"
        axis
        :ticks="dateTicks"
        :label="`Factory pull requests merged per week from 15 August to ${dateTicks.at(-1)!.label} 2026: ${totals.merged} merged of ${totals.opened} opened. One cell holds ${perCell} merges.`"
      />
      <p class="key deck-axis" aria-hidden="true">
        <span class="swatches">
          <span v-for="d in [1, 2, 3]" :key="d" class="deck-tex" :data-d="d" />
          <span class="deck-tex" />
        </span>
        1 cell = {{ perCell }} merges · 7-day columns · {{ number.format(totals.merged) }} merged of {{ number.format(totals.opened) }} opened
      </p>
    </div>
    <div class="daily">
      <p class="deck-eyebrow">
        Daily · each on its own scale
      </p>
      <dl class="m-0 grid gap-[var(--deck-s-6)]">
        <div v-for="(metric, index) in daily" :key="metric.label" class="metric deck-rise" :style="{ '--i': index + 2 }">
          <dt class="deck-label">
            {{ metric.label }}
          </dt>
          <dd class="metric-row">
            <DeckStat size="sm" :value="number.format(metric.total)" />
            <DeckCellHistogram
              class="spark"
              :values="metric.values"
              :per="Math.max(...metric.values) / dailyRows"
              :rows="dailyRows"
              :label="`${metric.label} per day, peak ${Math.max(...metric.values)}`"
            />
          </dd>
        </div>
      </dl>
    </div>
  </div>
  <p class="deck-source deck-rise mt-[var(--deck-s-6)]" :style="{ '--i': 6 }">
    Harlan GitHub Agent Journal and Stats · 15 Aug to {{ dateTicks.at(-1)!.label }} 2026, UTC · read 24 Nov
  </p>
</template>

<style scoped>
.results {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: end;
  gap: var(--deck-s-8);
}

.merges {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-4);
}

.weekly {
  --cell: 32px;
  --gap-x: 20px;
}

.key {
  contain: inline-size;
  justify-self: stretch;
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
}

.swatches {
  display: inline-flex;
  gap: 3px;
}

.swatches > span {
  display: block;
  width: 16px;
  height: 16px;
}

.daily {
  display: grid;
  gap: var(--deck-s-5);
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.metric {
  display: grid;
  gap: var(--deck-s-2);
}

.metric-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--deck-s-4);
}

.spark {
  --cell: 4px;
  --gap-x: 1px;
  --gap-y: 1px;
  --deck-dot: 1px;
  --hist-empty: transparent;
}

.spark :deep(.plot) {
  padding-bottom: 0;
  border-bottom-width: 1px;
}
</style>
