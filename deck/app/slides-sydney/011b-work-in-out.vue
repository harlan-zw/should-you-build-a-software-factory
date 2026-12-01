<script setup lang="ts">
import { defineSlide } from '#imports'
import { eraAverage, merged, workIn } from '#shared/work-flow'

const count = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 0 })
const average = { workIn: count.format(eraAverage('before', workIn)), merged: count.format(eraAverage('before', merged)) }

defineSlide({
  title: 'Before skills: 39 in, 19 merged a month',
  chapter: 'Why',
  notes: `1:15 → 1:35

The first of three looks at this chart. This one is 2025 only, before any skills or automation. Read the rows top to bottom, then the averages.

Say
This is the work that comes to me, and what I got out, before I automated anything. The top row is issues and pull requests from other people: about forty a month. The middle row is what I merged: about twenty. The bottom row is how long a PR stayed open: sixteen hours, typically. Keep these numbers in mind. We'll come back to this chart.

If asked
Public repositories I maintain: my own, nuxt-modules, Unhead and skilld.dev. The Nuxt team's nuxt/ repositories are left out. Work in counts only other people. Automation bots like Renovate are left out everywhere. Hours to resolve is the median for PRs closed that month; the mean swings with sweeps of old PRs. The thick lines are the 2025 averages.

Sources
data/github/pr-flow-2026-11.json and scripts/refresh-pr-flow.ts. GitHub GraphQL search, read 2 December 2026.`,
})
</script>

<template>
  <DeckHeading size="md">
    Before skills: {{ average.workIn }} in, {{ average.merged }} merged a month
  </DeckHeading>
  <WorkFlowChart until="2025-12" />
</template>
