<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const findings = snapshot.days.map(day => day.reviewFindings)

defineSlide({
  title: 'Building a software factory',
  layout: 'hero',
  chapter: 'How',
  notes: `3:00 → 3:10

Bridge into How. Pause on the title.

Say
That was the why. Here's what I built.

If asked
The ridges are the blocking findings Review raised each day, counted per Review run, 15 August to 29 November.`,
})
</script>

<template>
  <DeckSection :series="findings" caption="Terrain: blocking findings per Review run per day, 15 Aug to 29 Nov 2026">
    Building a software factory
  </DeckSection>
</template>
