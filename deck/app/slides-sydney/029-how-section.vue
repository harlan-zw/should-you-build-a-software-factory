<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const findings = snapshot.days.map(day => day.reviewFindings)

defineSlide({
  title: 'Building a software factory',
  layout: 'hero',
  chapter: 'How',
})
</script>

<template>
  <DeckSection :series="findings">
    Building a software factory
  </DeckSection>
</template>
