<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const fixes = snapshot.days.map(day => day.fixCommits)

defineSlide({
  title: 'Should you build one?',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `8:55 → 9:05

Pause. This divider opens Learnings: the seven learnings are the answer to the title question.

Say
So, should you build one? Here's what I learned. Seven things.

If asked
The ridges behind the title are the fixes the factory pushed after Review each day, 15 August to 29 November.`,
})
</script>

<template>
  <DeckSection :series="fixes" caption="Terrain: fixes pushed after Review per day, 15 Aug to 29 Nov 2026">
    Should you build one?
  </DeckSection>
</template>
