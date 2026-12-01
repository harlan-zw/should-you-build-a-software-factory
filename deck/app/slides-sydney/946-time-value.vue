<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import sample from '../../../data/factory/sydney-time-sample.json'

const { groups, sampledFromMergedPullRequests, illustrativeHourlyRateAUD } = sample
const merged = snapshot.pullRequests.merged
const sampleSize = groups.reduce((total, group) => total + group.count, 0)

/** Average minutes per PR in the sample, applied to every confirmed merge, rounded to 5 h. */
function estimatedHours(bound: 'minMinutes' | 'maxMinutes') {
  const minutes = groups.reduce((total, group) => total + group.count * group[bound], 0)
  return Math.round(minutes / sampleSize * merged / 60 / 5) * 5
}
const minHours = estimatedHours('minMinutes')
const maxHours = estimatedHours('maxMinutes')
const money = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
const timeValue = (hours: number) => `A$${money.format(hours * illustrativeHourlyRateAUD).toLowerCase()}`

const axisMax = 50
const axisTicks = [0, 10, 20, 30, 40, 50]
const share = (count: number) => Math.round(count / sampleSize * 100)

/** The minutes axis as cells, two minutes each. A cell inside the range is solid; a cell it only touches carries the overlap as density. */
const minutesPerCell = 2
const cellCount = axisMax / minutesPerCell
function rangeCells(min: number, max: number) {
  return Array.from({ length: cellCount }, (_, index) => {
    const from = index * minutesPerCell
    const overlap = Math.max(0, Math.min(max, from + minutesPerCell) - Math.max(min, from)) / minutesPerCell
    return overlap >= 0.999 ? 4 : overlap > 0.66 ? 3 : overlap > 0.33 ? 2 : overlap > 0.08 ? 1 : 0
  })
}

defineSlide({
  title: 'What work did the factory take on?',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026. Kept for its visual. Its hours now sit on the ledger ("The trade I made") as "Attention back".

Point to the three kinds of work, then the hours at the bottom.

Say
I sampled thirty merged PRs, from dependency refreshes to a duplicate robots tag fix across runtimes. I estimated the time for each kind of work, then applied that mix across all the merges. That’s roughly eighty-five to a hundred and eighty-five hours of PR prep. That's the attention I bought.

If asked
I drew the sample evenly through the first 509 merges, up to 19 November. I estimated time to find the change, make it, check it and open the PR. The estimate assumes the same mix holds for all 547 merges and that I would prepare each one by hand. I left out CI wait, human review, the merge decision and work after opening. Of the 547 merged PRs, the factory also published Review fixes on 96 and resolved conflicts on 37. A$100 per hour is an illustrative rate.

Sources
Harlan GitHub Agent Journal and original published PR changes. Public examples: nuxt-skew-protection #125, harlanzw.com #134 and nuxt-modules/robots #368.`,
})
</script>

<template>
  <DeckHeading size="md">
    What work did the factory take on?
    <template #sub>
      {{ sampleSize }} PRs sampled from the first {{ sampledFromMergedPullRequests }} merges · mix applied to all {{ merged }}
    </template>
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-6)]">
    <figure class="m-0 deck-rise">
      <div class="work-row head deck-source">
        <span>Share of sample</span>
        <span>Work the factory did</span>
        <div class="cells ticks" aria-hidden="true">
          <span v-for="tick in axisTicks" :key="tick" :data-edge="tick === 0 ? 'start' : tick === axisMax ? 'end' : undefined" :style="{ gridColumn: tick === axisMax ? cellCount : tick / minutesPerCell + 1 }">{{ tick }}</span>
        </div>
        <span class="text-right">Per PR</span>
      </div>
      <ul class="rows">
        <li v-for="(group, index) in groups" :key="group.label" class="work-row">
          <span class="share">
            <DeckStat size="sm" :value="share(group.count)" unit="%" />
            <span class="deck-source">{{ group.count }} of {{ sampleSize }}</span>
          </span>
          <span>
            <strong class="deck-card-title block">{{ group.label }}</strong>
            <a :href="group.exampleUrl" target="_blank" rel="noopener noreferrer" class="deck-label hover:underline">{{ group.example }}</a>
          </span>
          <span class="cells deck-fade" role="img" :aria-label="`${group.minMinutes} to ${group.maxMinutes} minutes per PR`" :style="{ '--i': index }">
            <span
              v-for="(d, cell) in rangeCells(group.minMinutes, group.maxMinutes)"
              :key="cell"
              class="cell"
              :class="d ? 'deck-tex' : 'empty'"
              :data-d="d && d < 4 ? d : undefined"
            />
          </span>
          <span class="deck-num deck-t-body text-right deck-fade" :style="{ '--i': index }">{{ group.minMinutes }}–{{ group.maxMinutes }} min</span>
        </li>
      </ul>
      <p class="deck-source pt-[var(--deck-s-3)] text-right">
        Estimated minutes to find the change, make it, check it and open the PR
      </p>
    </figure>
    <div class="totals deck-rise" :style="{ '--i': 3 }">
      <p class="hours">
        <DeckStat size="lg" :value="`${minHours}–${maxHours}`" unit="h" />
        <span class="deck-label">of PR prep across {{ merged }} merges</span>
      </p>
      <DeckStat class="money" size="sm" :value="`${timeValue(minHours)}–${timeValue(maxHours)}`" owner="neutral">
        At A${{ illustrativeHourlyRateAUD }}/h, before build and upkeep
      </DeckStat>
    </div>
  </div>
</template>

<style scoped>
.work-row {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 640px 190px;
  align-items: center;
  gap: var(--deck-s-6);
}

.work-row.head {
  padding-bottom: var(--deck-s-3);
}

.rows > .work-row {
  padding-block: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.rows > .work-row:last-child {
  border-bottom: 1px solid var(--ui-border);
}

.share {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-2);
}

/* Two minutes per cell, 0 to 50. Empty cells keep a dot, so the scale stays visible. */
.cells {
  display: grid;
  grid-template-columns: repeat(25, minmax(0, 1fr));
  gap: 5px;
}

.cell {
  position: relative;
  display: block;
  aspect-ratio: 1;
}

.cell.empty::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}

.ticks > span {
  grid-row: 1;
  translate: -50% 0;
}

.ticks > span[data-edge='start'] {
  translate: none;
}

.ticks > span[data-edge='end'] {
  justify-self: end;
  translate: none;
}

.totals {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--deck-s-6);
}

.hours {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-4);
}

.totals .money {
  justify-items: end;
  text-align: right;
}
</style>
