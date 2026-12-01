<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Draw one line through the noise',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `14:20 → 14:35

Learning 3 of 7. Say the line. Move on.

Say
It will find more than you can read, so draw one line that decides what blocks a merge.`,
})
</script>

<template>
  <DeckLesson :n="3" :total="7">
    Draw one line through the noise
  </DeckLesson>
</template>
