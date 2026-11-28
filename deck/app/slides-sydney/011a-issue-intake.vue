<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/github/sydney-issue-intake.json'

const format = new Intl.NumberFormat('en-AU')
const months = snapshot.monthly.map(month => ({ label: month.label, count: month.groups.reduce((total, count) => total + count, 0) }))
const max = Math.max(...months.map(month => month.count))
const average = months.reduce((total, month) => total + month.count, 0) / months.length
const coreAverage = snapshot.monthly.reduce((total, month) => total + month.groups[0]!, 0) / months.length
const repoCount = snapshot.groups.reduce((total, group) => total + group.repos.length, 0)

defineSlide({
  title: '269 new issues a month',
  chapter: 'Why I built it',
  notes: `2:05 → 2:40

Say the average once. Point to the growth across the three months.

Say
Across these public projects, about two hundred and sixty-nine new issues opened each month. Nuxt core accounted for fifty-four. That’s the volume the repos see. I still have to decide what work I can take on.

If asked
This is a frozen GitHub search snapshot of issues opened from August to October 2026. It covers 39 active public repositories. I used the GitHub origins from my pkg and sites checkouts in my own and maintained organisations. I also included the active public repositories in skilld-dev. The chart includes Nuxt core, Nuxt modules, Unhead, the Skilld projects, and my other packages and sites. It excludes pull requests, forks, archived and private repositories, and unrelated clones. Counts cover repository intake. They do not represent assignments to me.

Sources
data/github/sydney-issue-intake.json. GitHub Search API counts, verified 20 November 2026.`,
})
</script>

<template>
  <DeckHeading size="md">
    {{ format.format(Math.round(average)) }} new issues a month
    <template #sub>
      Aug to Oct 2026 · {{ repoCount }} public repos
    </template>
  </DeckHeading>
  <div class="grid grid-cols-[1.5fr_1fr] items-center gap-24">
    <SydneyFeedbackQr />
    <figure class="m-0">
      <figcaption class="mb-7 text-[32px] font-semibold text-highlighted">
        Issues opened
      </figcaption>
      <ul class="grid gap-6">
        <li v-for="month in months" :key="month.label" class="grid grid-cols-[86px_1fr_96px] items-center gap-6">
          <span class="text-[32px] text-toned">{{ month.label }}</span>
          <div class="h-9 bg-elevated" aria-hidden="true">
            <div class="h-full bg-primary/75" :style="{ width: `${month.count / max * 100}%` }" />
          </div>
          <strong class="text-right font-mono text-[40px]">{{ format.format(month.count) }}</strong>
        </li>
      </ul>
    </figure>
    <div class="border-l border-default pl-12">
      <p class="font-mono text-[66px] leading-tight text-primary">
        {{ format.format(Math.round(coreAverage)) }}
      </p>
      <p class="text-[32px] font-semibold">
        per month in Nuxt core
      </p>
      <p class="mt-7 max-w-[510px] text-[29px] text-toned">
        Also covers Nuxt modules, Unhead, Skilld, and my other packages and sites.
      </p>
    </div>
  </div>
</template>
