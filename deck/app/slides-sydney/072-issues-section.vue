<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const conflicts = snapshot.days.map(day => day.conflictResolutions)

defineSlide({
  title: 'What broke at scale',
  layout: 'hero',
  chapter: 'What broke at scale',
  notes: `10:05 → 10:10

Pause. The next cases show when work stops, what it costs, and when it waits.

If asked
The ridges behind the title are the conflicts the factory resolved each day, 15 August to 23 November.`,
})
</script>

<template>
  <DeckSection :series="conflicts" caption="Terrain: merge conflicts resolved per day, 15 Aug to 23 Nov 2026">
    What broke at scale
  </DeckSection>
</template>
