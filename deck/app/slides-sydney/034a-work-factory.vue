<script setup lang="ts">
import { defineSlide } from '#imports'
import { growthSince2025, merged, workIn } from '#shared/work-flow'

const growth = { workIn: growthSince2025('factory', workIn), merged: growthSince2025('factory', merged) }

defineSlide({
  title: 'Factory: 3× more work in, 67× more merged',
  chapter: 'So what',
  notes: `7:50 → 8:10

The last look at the chart: everything to November 2026. The skills era now looks small too.

Say
Here's the chart from the start, with the factory on. Work in tripled since 2025. What gets merged went up sixty-seven times, and a PR typically closes in under an hour. That's the headline. Now let's see if it fixed the things I actually cared about.

If asked
Monthly averages, 2025 against September to November 2026: work in 39 to 105, merged 19 to 1,235, median hours to resolve 16 to 0.9. Many merges are the factory fixing issues its own routines filed, so the merge count runs ahead of outside demand. Other people's PRs did not get faster: their monthly median was 18 to 37 hours from September to November 2026. Until September the factory opened PRs as me, so the bar colour marks the era, not the author.

Sources
data/github/pr-flow-2026-11.json and scripts/refresh-pr-flow.ts.`,
})
</script>

<template>
  <DeckHeading size="md">
    Factory: {{ growth.workIn }}× more work in, {{ growth.merged }}× more merged
  </DeckHeading>
  <WorkFlowChart until="2026-11" />
</template>
