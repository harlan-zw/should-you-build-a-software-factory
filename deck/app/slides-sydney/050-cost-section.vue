<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const conflicts = snapshot.days.map(day => day.conflictResolutions)

defineSlide({
  title: 'What it cost',
  layout: 'hero',
  chapter: 'What it cost',
  notes: `9:55 → 10:00

Pause. Three losses on the ledger: a run I had to stop, retries I paid for, and a CI bill.

If asked
The ridges behind the title are the conflicts the factory resolved each day, 15 August to 23 November.`,
})
</script>

<template>
  <DeckSection :series="conflicts" caption="Terrain: merge conflicts resolved per day, 15 Aug to 23 Nov 2026">
    What it cost
  </DeckSection>
</template>
