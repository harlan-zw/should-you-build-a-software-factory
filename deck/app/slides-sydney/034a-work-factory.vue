<script setup lang="ts">
import { defineSlide } from '#imports'
import { growthSince2025, issues, prsCreated } from '#shared/work-flow'

const growth = { issues: growthSince2025('factory', issues), prs: growthSince2025('factory', prsCreated) }

defineSlide({
  title: 'Factory: same issues, 56× the PRs',
  chapter: 'So what',
  notes: `7:50 → 8:10

The last look at the chart: everything to November 2026. The skills era now looks small too.

Say
Here's the chart from the start, with the factory on. The issues coming in barely moved. The PRs went up fifty-six times, and a PR typically closes in under an hour. That's the headline. Now let's see if it fixed the things I actually cared about.

If asked
Monthly averages, 2025 against September to November 2026: issues 30 to 32, PRs created 23 to 1,285, lead time 16 hours to 0.9. Many PRs are the factory fixing issues its own routines filed, so the PR count runs ahead of outside demand. Other people's PRs did not get faster: their monthly median lead time was 18 to 37 hours from September to November 2026. Until September the factory opened PRs as me, so the bar colour marks the era, not the author.
Public repositories I maintain: my own, nuxt-modules, Unhead and skilld.dev; the Nuxt team's nuxt/ repositories are left out. Issues count only other people: my own and the factory's issues do not count, because routines file many. PRs count everyone but automation bots like Renovate, so they include mine and the factory's. Lead time is the median hours from a PR opening to its merge or close, for PRs closed that month.

Sources
data/github/pr-flow-2026-11.json and scripts/refresh-pr-flow.ts.`,
})
</script>

<template>
  <DeckHeading size="md">
    Factory: {{ growth.issues === 1 ? 'same issues' : `${growth.issues}× the issues` }}, {{ growth.prs }}× the PRs
  </DeckHeading>
  <WorkFlowChart until="2026-11" />
</template>
