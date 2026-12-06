<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import merges2026 from '../../../data/github/merges-2026-12-02.json'

const number = new Intl.NumberFormat('en-AU')
const usd = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })
const days = snapshot.days
const last = days.at(-1)!

/**
 * Every merge in my repositories each week from 5 January to 29 November 2026
 * (data/github/merges-2026-12-02.json, scripts/count-merges.ts).
 */
const weeks = merges2026.weeks
const merges = weeks.map(column => column.merged)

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

/** September to November 2026 monthly average merges (exact 3 full factory months). */
const runningMonths = merges2026.months.filter(month => ['2026-09', '2026-10', '2026-11'].includes(month.month))
const avgMergesPerMonth = Math.round(runningMonths.reduce((total, month) => total + month.merged, 0) / runningMonths.length)

/**
 * Daily API-list spend extrapolated from the measured 17–29 Nov Payback window ($1,479.88)
 * weighted by each day's review findings, repair commits, conflict resolutions, and factory merges,
 * then aligned week-for-week onto the same 47-week 2026 timeline as merges.
 */
const paybackWindow = days.filter(day => day.date >= '2026-11-17' && day.date <= '2026-11-29')
function sumField(rows: typeof days, key: 'reviewFindings' | 'fixCommits' | 'conflictResolutions' | 'merged') {
  return rows.reduce((sum, row) => sum + row[key], 0)
}
const roleUsd = (role: string) => snapshot.payback.roles.find(r => r.role === role)!.estimatedUsd
const reviewUsd = snapshot.payback.review.estimatedUsd
const repairUsd = roleUsd('review_fix')
const conflictUsd = roleUsd('conflict_resolution')
const restUsd = snapshot.payback.estimatedUsd - reviewUsd - repairUsd - conflictUsd

const rateReview = reviewUsd / sumField(paybackWindow, 'reviewFindings')
const rateRepair = repairUsd / sumField(paybackWindow, 'fixCommits')
const rateConflict = conflictUsd / sumField(paybackWindow, 'conflictResolutions')
const rateRest = restUsd / sumField(paybackWindow, 'merged')

const weeklySpendRaw = Array.from<number>({ length: weeks.length }).fill(0)
let sepNovUsd = 0
for (const day of days) {
  const spend = day.reviewFindings * rateReview
    + day.fixCommits * rateRepair
    + day.conflictResolutions * rateConflict
    + day.merged * rateRest
  if (day.date >= '2026-09-01' && day.date <= '2026-11-30')
    sepNovUsd += spend
  const idx = weekOf(day.date)
  if (idx >= 0)
    weeklySpendRaw[idx] = (weeklySpendRaw[idx] ?? 0) + spend
}
const weeklySpend = weeklySpendRaw.map(val => Math.round(val))
const avgSpendPerMonth = Math.round(sepNovUsd / 3)

/** Both twin DeckCellHistograms share identical 47-week columns, 50-unit cells, and 23-row height. */
const perCell = 50
const sharedRows = Math.ceil(Math.max(...merges, ...weeklySpend) / perCell)

const panels = [
  {
    label: 'Avg. merges / month',
    value: number.format(avgMergesPerMonth),
    owner: 'factory' as const,
    values: merges,
    aria: `Pull requests merged per week from 5 January to ${dateTicks.at(-1)!.label} 2026, averaging ${number.format(avgMergesPerMonth)} per month from September to November. One cell holds ${perCell} merges.`,
  },
  {
    label: 'Avg. est. API spend / month',
    value: `~US${usd.format(avgSpendPerMonth)}`,
    owner: 'neutral' as const,
    values: weeklySpend,
    aria: `Estimated weekly API-list spend from 5 January to ${dateTicks.at(-1)!.label} 2026, averaging about US$${number.format(avgSpendPerMonth)} per month from September to November. One cell holds US$${perCell}.`,
  },
]

defineSlide({
  title: '2,317 merges · ~$2,009 / month',
  chapter: 'So what',
  loop: 'review',
})
</script>

<template>
  <DeckHeading size="md">
    Output and API spend
  </DeckHeading>

  <div class="results">
    <section
      v-for="(panel, index) in panels"
      :key="panel.label"
      class="col deck-rise"
      :style="{ '--i': index * 0.4 }"
    >
      <DeckStat
        size="lg"
        :label="panel.label"
        :value="panel.value"
        :owner="panel.owner"
      />
      <div class="chart-box">
        <DeckCellHistogram
          class="weekly"
          :owner="panel.owner"
          :values="panel.values"
          :per="perCell"
          :rows="sharedRows"
          axis
          :ticks="dateTicks"
          :marker="factoryStart"
          :span="chinaDip"
          :label="panel.aria"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.results {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  width: 100%;
  margin-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border-accented);
}

.col {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-5);
  padding: var(--deck-s-5) var(--deck-s-5) 0 0;
}

.col + .col {
  padding-right: 0;
  padding-left: var(--deck-s-5);
  border-left: 1px solid var(--ui-border);
}

.chart-box {
  padding-top: var(--deck-s-5);
}

.weekly {
  --cell: 11px;
  --gap-x: 3px;
  --gap-y: 3px;
}
</style>
