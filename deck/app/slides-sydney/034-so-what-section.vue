<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const merges = snapshot.days.map(day => day.merged)

defineSlide({
  title: 'So, did it work?',
  layout: 'hero',
  chapter: 'So what',
  notes: `6:15 → 6:20

Bridge into So what. Ask it plainly.

Say
So what did all of that ship?

If asked
The ridges are the factory's confirmed merges each day, 15 August to 29 November.`,
})
</script>

<template>
  <DeckSection :series="merges" caption="Terrain: confirmed merges per day, 15 Aug to 29 Nov 2026">
    So, did it work?
  </DeckSection>
</template>
