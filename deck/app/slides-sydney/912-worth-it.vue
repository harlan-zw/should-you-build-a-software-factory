<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const merges = snapshot.days.map(day => day.merged)

defineSlide({
  title: 'Was it worth it?',
  layout: 'hero',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026. Kept for its visual.

Pause before showing the results.

Say
That’s the work coming in. What did the factory give me back?

If asked
The ridges behind the title are the factory’s confirmed merges per day, 15 August to 23 November.`,
})
</script>

<template>
  <DeckSection :series="merges" caption="Terrain: confirmed merges per day, 15 Aug to 23 Nov 2026">
    Was it worth it?
  </DeckSection>
</template>
