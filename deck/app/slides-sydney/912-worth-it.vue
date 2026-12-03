<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const merges = snapshot.days.map(day => day.merged)

defineSlide({
  title: 'Was it worth it?',
  layout: 'hero',
  chapter: 'Spare',
})
</script>

<template>
  <DeckSection :series="merges" caption="Terrain: confirmed merges per day, 15 Aug to 23 Nov 2026">
    Was it worth it?
  </DeckSection>
</template>
