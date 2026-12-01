<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const conflicts = snapshot.days.map(day => day.conflictResolutions)

defineSlide({
  title: 'What it cost',
  layout: 'hero',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026 after the story interview. Kept for its visual.

Pause. Three losses on the ledger: a run I had to stop, retries I paid for, and a CI bill.

If asked
The ridges behind the title are the conflicts the factory resolved each day, 15 August to 29 November.`,
})
</script>

<template>
  <DeckSection :series="conflicts" caption="Terrain: merge conflicts resolved per day, 15 Aug to 29 Nov 2026">
    What it cost
  </DeckSection>
</template>
