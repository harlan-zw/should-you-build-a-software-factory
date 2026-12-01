<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const fixes = snapshot.days.map(day => day.fixCommits)

defineSlide({
  title: 'What did I learn?',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `12:10 → 12:20

Pause. This divider opens Learnings: seven things I learned.

Say
So, what did I learn? Seven things.

If asked
The ridges behind the title are the fixes the factory pushed after Review each day, 15 August to 29 November.`,
})
</script>

<template>
  <DeckSection :series="fixes">
    What did I learn?
  </DeckSection>
</template>
