<script setup lang="ts">
import { defineSlide } from '#imports'
import { growthSince2025, issues, prsCreated } from '#shared/work-flow'

const growth = { issues: growthSince2025('factory', issues), prs: growthSince2025('factory', prsCreated) }

defineSlide({
  title: 'Factory: same issues, 56× the PRs',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    Factory: {{ growth.issues === 1 ? 'same issues' : `${growth.issues}× the issues` }}, {{ growth.prs }}× the PRs
  </DeckHeading>
  <WorkFlowChart until="2026-11" />
</template>
