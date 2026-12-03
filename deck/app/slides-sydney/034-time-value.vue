<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'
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
const share = (count: number) => `${Math.round(count / sampleSize * 100)}%`

defineSlide({
  title: 'What work did the factory take on?',
  chapter: 'What I bought',
  notes: `3:35 → 4:20

Point to the three kinds of work, then the hours at the bottom.

Say
I sampled thirty merged PRs, from dependency refreshes to a prerender fix across two runtimes. I estimated the time for each kind of work, then applied that mix across all the merges. That’s roughly eighty-five to a hundred and eighty hours of PR prep. I still decide what ships. Here is how I actually run it in GitHub.

If asked
I drew the sample evenly through the first 509 merges, up to 19 November. I estimated time to find the change, make it, check it and open the PR. The estimate assumes the same mix holds for all 531 merges and that I would prepare each one by hand. I left out CI wait, human review, the merge decision and work after opening. Of the 531 merged PRs, the factory also published Review fixes on 92 and resolved conflicts on 30. A$100 per hour is an illustrative rate.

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
  <div class="grid gap-14">
    <figure class="m-0 deck-rise">
      <div class="work-row deck-source pb-4">
        <span>Share of sample</span>
        <span>Work the factory did</span>
        <div class="flex justify-between" aria-hidden="true">
          <span v-for="tick in axisTicks" :key="tick">{{ tick }}</span>
        </div>
        <span class="text-right">Per PR</span>
      </div>
      <ul class="divide-y divide-default border-y border-default">
        <li v-for="(group, index) in groups" :key="group.label" class="work-row py-7">
          <span class="flex items-baseline gap-3">
            <b class="deck-num text-[52px]">{{ share(group.count) }}</b>
            <span class="deck-source">{{ group.count }} of {{ sampleSize }}</span>
          </span>
          <span>
            <strong class="block text-[38px] leading-tight text-highlighted">{{ group.label }}</strong>
            <a :href="group.exampleUrl" target="_blank" rel="noopener noreferrer" class="deck-label hover:underline">{{ group.example }}</a>
          </span>
          <span class="range" :aria-label="`${group.minMinutes} to ${group.maxMinutes} minutes per PR`">
            <span
              class="range-bar deck-grow"
              :style="{ 'left': `${group.minMinutes / axisMax * 100}%`, 'width': `${(group.maxMinutes - group.minMinutes) / axisMax * 100}%`, '--i': index }"
            />
          </span>
          <span class="deck-num text-right text-[34px] deck-fade" :style="{ '--i': index }">{{ group.minMinutes }}–{{ group.maxMinutes }} min</span>
        </li>
      </ul>
      <p class="deck-source pt-4 text-right">
        Estimated minutes to find the change, make it, check it and open the PR
      </p>
    </figure>
    <div class="totals deck-rise" :style="{ '--i': 3 }">
      <p>
        <strong class="deck-num text-[96px] text-[var(--deck-factory)]">{{ minHours }}–{{ maxHours }} h</strong>
        <span class="deck-label ml-5">of PR prep across {{ merged }} merges</span>
      </p>
      <p class="text-right">
        <strong class="deck-num block text-[52px]">{{ timeValue(minHours) }}–{{ timeValue(maxHours) }}</strong>
        <span class="deck-source">At A${{ illustrativeHourlyRateAUD }}/h, before build and upkeep</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.work-row {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr) 560px 190px;
  align-items: center;
  gap: 40px;
}

.range {
  position: relative;
  display: block;
  height: 32px;
  border-radius: 6px;
  background:
    repeating-linear-gradient(90deg, var(--deck-track) 0 1px, transparent 1px 20%),
    linear-gradient(var(--deck-track), var(--deck-track)) center / 100% 2px no-repeat;
}

.range-bar {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 6px;
  background: var(--deck-factory);
  transform-origin: left;
}

.totals {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
}
</style>
