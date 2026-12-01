<script setup lang="ts">
import { defineSlide } from '#imports'
import { growthSince2025, merged, workIn } from '#shared/work-flow'

const growth = { workIn: growthSince2025('skills', workIn), merged: growthSince2025('skills', merged) }

defineSlide({
  title: 'Skills: 2× more work in, 7× more merged',
  chapter: 'Why',
  notes: `2:40 → 3:05

The second look at the chart: 2025 plus the skills era, January to July 2026. The 2025 bars shrink because the scale grew.

Say
Then I started turning those repeated prompts into skills. Work in doubled. What I merged went up seven times, and PRs closed in about an hour. But I was still the one running every skill, by hand. I was the bottleneck.

If asked
Monthly averages, 2025 against January to July 2026: work in 39 to 73, merged 19 to 126. Median hours to resolve: 16 to about 1.

Sources
data/github/pr-flow-2026-11.json and scripts/refresh-pr-flow.ts.`,
})
</script>

<template>
  <DeckHeading size="md">
    Skills: {{ growth.workIn }}× more work in, {{ growth.merged }}× more merged
  </DeckHeading>
  <WorkFlowChart until="2026-07" />
</template>
