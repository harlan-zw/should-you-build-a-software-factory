<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const fixes = snapshot.days.map(day => day.fixCommits)

defineSlide({
  title: 'What did I learn?',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckSection :series="fixes">
    What did I learn?
  </DeckSection>
</template>
