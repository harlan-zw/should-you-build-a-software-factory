<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'The boring jobs do the most work',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `11:30 → 11:45

Learning 1 of 7. Say the line. Move on.

Say
The boring jobs, the ones I set on a schedule and forgot about, did most of the work.`,
})
</script>

<template>
  <DeckLesson :n="1" :total="7">
    The boring jobs do the most work
  </DeckLesson>
</template>
