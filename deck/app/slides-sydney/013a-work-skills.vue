<script setup lang="ts">
import { defineSlide } from '#imports'
import { growthSince2025, issues, prsCreated } from '#shared/work-flow'

const growth = { issues: growthSince2025('skills', issues), prs: growthSince2025('skills', prsCreated) }

defineSlide({
  title: 'Skills: same issues, 6× the PRs',
  chapter: 'Why',
  notes: `2:40 → 3:05

The second look at the chart: 2025 plus the skills era, January to July 2026. The 2025 bars shrink because the scale grew.

Say
Then I started turning those repeated prompts into skills. Issues stayed about the same. The PRs I could create went up six times, and lead time dropped from sixteen hours to about one. But I was still the one running every skill, by hand. I was the bottleneck.

If asked
Monthly averages, 2025 against January to July 2026: issues 30 to 39, PRs created 23 to 139, lead time 16 hours to about 1.
Public repositories I maintain: my own, nuxt-modules, Unhead and skilld.dev; the Nuxt team's nuxt/ repositories are left out. Issues count only other people: my own and the factory's issues do not count, because routines file many. PRs count everyone but automation bots like Renovate, so they include mine and the factory's. Lead time is the median hours from a PR opening to its merge or close, for PRs closed that month.

Sources
data/github/pr-flow-2026-11.json and scripts/refresh-pr-flow.ts.`,
})
</script>

<template>
  <DeckHeading size="md">
    Skills: {{ growth.issues === 1 ? 'same issues' : `${growth.issues}× the issues` }}, {{ growth.prs }}× the PRs
  </DeckHeading>
  <WorkFlowChart until="2026-07" />
</template>
