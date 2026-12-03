<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const conflicts = snapshot.days.map(day => day.conflictResolutions)

defineSlide({
  title: 'What it cost',
  layout: 'hero',
  chapter: 'Spare',
})
</script>

<template>
  <DeckSection :series="conflicts" caption="Terrain: merge conflicts resolved per day, 15 Aug to 29 Nov 2026">
    What it cost
  </DeckSection>
</template>
