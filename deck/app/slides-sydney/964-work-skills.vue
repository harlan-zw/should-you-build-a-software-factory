<script setup lang="ts">
import { defineSlide } from '#imports'
import { growthSince2025, issues, prsCreated } from '#shared/work-flow'

const growth = { issues: growthSince2025('skills', issues), prs: growthSince2025('skills', prsCreated) }

defineSlide({
  title: 'Skills: same issues, 6× the PRs',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    Skills: {{ growth.issues === 1 ? 'same issues' : `${growth.issues}× the issues` }}, {{ growth.prs }}× the PRs
  </DeckHeading>
  <WorkFlowChart until="2026-07" />
</template>
