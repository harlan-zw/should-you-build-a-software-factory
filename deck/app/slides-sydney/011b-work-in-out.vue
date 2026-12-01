<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: '2025',
  chapter: 'Why',
  notes: `1:15 → 1:35

The first of three looks at this chart. This one is 2025 only, before any skills or automation. Read the three rows, then the averages.

Say
Here's my 2025, before I automated anything. Issues other people opened. PRs created. And lead time: how long a PR stays open. Keep these numbers in mind. We'll come back to this chart.

If asked
Public repositories I maintain: my own, nuxt-modules, Unhead and skilld.dev. The Nuxt team's nuxt/ repositories are left out. Issues count only other people: my own and the factory's issues do not count. PRs count everyone but automation bots like Renovate. Lead time is the median hours from a PR opening to its merge or close, for PRs closed that month; the mean swings with sweeps of old PRs. The thick lines are the 2025 averages.

Sources
data/github/pr-flow-2026-11.json and scripts/refresh-pr-flow.ts. GitHub GraphQL search, read 2 December 2026.`,
})
</script>

<template>
  <DeckHeading size="md">
    2025
  </DeckHeading>
  <WorkFlowChart until="2025-12" />
</template>
