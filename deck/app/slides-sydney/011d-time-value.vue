<script setup lang="ts">
import { defineSlide } from '#imports'
import sample from '../../../data/factory/sydney-time-sample.json'

const { groups, mergedPullRequests, illustrativeHourlyRateAUD } = sample
const sampleSize = groups.reduce((total, group) => total + group.count, 0)
function estimatedHours(bound: 'minMinutes' | 'maxMinutes') {
  const minutes = groups.reduce((total, group) => total + group.count * group[bound], 0)
  return Math.round(minutes / sampleSize * mergedPullRequests / 60 / 5) * 5
}
const minHours = estimatedHours('minMinutes')
const maxHours = estimatedHours('maxMinutes')
const money = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
const timeValue = (hours: number) => `A$${money.format(hours * illustrativeHourlyRateAUD).toLowerCase()}`

defineSlide({
  title: 'What work did the factory take on?',
  chapter: 'How it went',
  notes: `3:30 → 4:15

Point to the three examples, then the hours at the bottom.

Say
I sampled thirty merged PRs, from dependency refreshes to a prerender fix across two runtimes. I estimated the time for each kind of work, then applied that mix across all the merges. That’s roughly eighty to a hundred and seventy hours of PR prep. I still decide what ships.

If asked
I spaced the sample evenly through the merge history. I estimated time to find the change, make it, check it and open the PR. The estimate assumes I would prepare all 509 changes by hand. I left out CI wait, human review, the merge decision and work after opening. Across the 509, the factory also published Review fixes on 87 PRs and resolved conflicts on 29. A$100 per hour is an illustrative rate.

Sources
Harlan GitHub Agent Journal and original published PR changes. Public examples: nuxt-skew-protection #125, harlanzw.com #134 and nuxt-modules/robots #368.`,
})
</script>

<template>
  <DeckHeading size="md">
    What work did the factory take on?
    <template #sub>
      {{ sampleSize }} sampled from {{ mergedPullRequests }} merged PRs
    </template>
  </DeckHeading>
  <figure class="mx-auto m-0 w-full max-w-[1420px]">
    <table class="w-full table-fixed text-left">
      <thead class="text-[28px] text-toned">
        <tr class="border-b border-default">
          <th scope="col" class="w-[16%] pb-2 font-normal">
            Sample
          </th>
          <th scope="col" class="pb-2 font-normal">
            Work the factory did
          </th>
          <th scope="col" class="w-[28%] pb-2 text-right font-normal">
            Est. time per PR
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="group in groups" :key="group.label" class="border-b border-default">
          <td class="py-4 font-mono text-[38px] text-highlighted">
            {{ group.count }}
          </td>
          <th scope="row" class="py-4 font-normal leading-tight">
            <span class="block text-[36px] font-semibold text-highlighted">{{ group.label }}</span>
            <span class="block text-[28px] text-toned">{{ group.example }}</span>
          </th>
          <td class="py-4 text-right font-mono text-[33px] text-highlighted">
            {{ group.minMinutes }}–{{ group.maxMinutes }} min
          </td>
        </tr>
      </tbody>
    </table>
    <figcaption class="mt-6 flex items-baseline justify-between gap-6">
      <p class="m-0">
        <strong class="mr-3 font-mono text-[64px] font-semibold text-primary">{{ minHours }}–{{ maxHours }} h</strong>
        <span class="text-[28px] text-toned">estimated PR prep</span>
      </p>
      <p class="m-0 text-right">
        <strong class="block font-mono text-[40px] font-semibold text-highlighted">{{ timeValue(minHours) }}–{{ timeValue(maxHours) }}</strong>
        <span class="text-[25px] text-toned">At A${{ illustrativeHourlyRateAUD }}/h, before build and upkeep</span>
      </p>
    </figcaption>
  </figure>
</template>
