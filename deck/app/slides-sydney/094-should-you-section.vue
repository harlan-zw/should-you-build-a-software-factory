<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const fixes = snapshot.days.map(day => day.fixCommits)

defineSlide({
  title: 'Should you build one?',
  layout: 'hero',
  chapter: 'Should you build one?',
  notes: `14:30 → 14:35

Pause. Now answer the title question, then open the live board.

If asked
The ridges behind the title are the fixes the factory pushed after Review each day, 15 August to 23 November.`,
})
</script>

<template>
  <DeckSection :series="fixes" caption="Terrain: fixes pushed after Review per day, 15 Aug to 23 Nov 2026">
    Should you build one?
  </DeckSection>
</template>
