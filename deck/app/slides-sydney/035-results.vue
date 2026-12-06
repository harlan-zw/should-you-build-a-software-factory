<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import merges2026 from '../../../data/github/merges-2026-12-02.json'

const number = new Intl.NumberFormat('en-AU')
const days = snapshot.days
const last = days.at(-1)!

/**
 * Every merge in my repositories each week from 1 June 2026, ten weeks before the factory, not only
 * the factory's own: until September it opened PRs as me (data/github/merges-2026-12-02.json,
 * scripts/count-merges.ts). One cell is 100 merges.
 */
const weeks = merges2026.weeks
const merges = weeks.map(column => column.merged)
const perCell = 50

/** The week holding a date: weeks run seven days from their `from`. */
const weekOf = (date: string) => weeks.findLastIndex(column => column.from <= date)
const dateLabel = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const dateTicks = [
  ...['2026-01-05', '2026-04-01', '2026-07-01', '2026-10-01'].map(date => ({ index: weekOf(date), label: dateLabel.format(new Date(date)) })),
  { index: weeks.length - 1, label: dateLabel.format(new Date(last.date)) },
]
/** The factory's first commit, 15 August 2026. */
const factoryStart = { index: weekOf('2026-08-15'), label: 'Factory' }
/** Travelling in China: 15 October to 16 November 2026 (four quiet weeks: 149–331 merges). */
const chinaDip = { from: weekOf('2026-10-19'), to: weekOf('2026-11-09'), label: 'In China' }

/**
 * Average merges a month, September to November 2026. No 2025 comparison: before the factory I
 * mostly pushed straight to main, so merged PRs undercount that year's work.
 */
const running = merges2026.months.filter(month => ['2026-09', '2026-10', '2026-11'].includes(month.month))
const perMonth = Math.round(running.reduce((total, month) => total + month.merged, 0) / running.length)

/**
 * Labels in plain words. "Bugs fixed on PRs" is Stats' fixCommits: Repair commits pushed after Review.
 * "Bugs caught by review" is Stats' reviewFindings: the blocking findings of each completed Review run,
 * so a blocker that survives a re-Review counts again (EVIDENCE.md). "CI issues fixed" is merges from the
 * CI review Routine plus broken main branches repaired (ciFixed, added 2 December 2026; 103 + 61).
 */
const daily = [
  { label: 'Bugs fixed on PRs', total: snapshot.stats.fixCommits, values: days.map(day => day.fixCommits) },
  { label: 'Conflicts resolved', total: snapshot.stats.conflictResolutions, values: days.map(day => day.conflictResolutions) },
  { label: 'Blocking findings (incl. re-runs)', total: snapshot.stats.reviewFindings, values: days.map(day => day.reviewFindings) },
  { label: 'CI issues fixed', total: days.reduce((sum, day) => sum + day.ciFixed, 0), values: days.map(day => day.ciFixed) },
]
/** Each small chart fills the same height: its own peak sets its own scale. */
const dailyRows = 16

defineSlide({
  title: '2,317 merges a month',
  chapter: 'So what',
  loop: 'review',
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ number.format(perMonth) }}</em> merges a month
  </DeckHeading>
  <div class="results">
    <div class="merges deck-rise">
      <DeckCellHistogram
        class="weekly"
        :values="merges"
        :per="perCell"
        axis
        :ticks="dateTicks"
        :marker="factoryStart"
        :span="chinaDip"
        :label="`Pull requests merged per week in my repositories from 5 January to ${dateTicks.at(-1)!.label} 2026; the factory started on 15 August, with a dip while in China from mid-October to mid-November. One cell holds ${perCell} merges.`"
      />
    </div>
    <div class="daily">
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
  --cell: 13px;
  --gap-x: 4px;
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
