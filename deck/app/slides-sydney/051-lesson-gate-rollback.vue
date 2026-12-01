<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Gate where a rollback hurts',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `12:45 → 13:00

Learning 6 of 7. Say the line. Move on.

Say
Put the gate where a rollback is expensive, and ship fast where it's cheap.`,
})
</script>

<template>
  <DeckLesson :n="6" :total="7">
    Gate where a rollback hurts
  </DeckLesson>
</template>
