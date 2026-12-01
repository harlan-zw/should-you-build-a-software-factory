<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Make your tests prove something',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `13:45 → 14:00

Learning 4 of 7. Say the line. Move on.

Say
A green check only means something if the tests prove the behaviour.`,
})
</script>

<template>
  <DeckLesson :n="4" :total="7">
    Make your tests prove something
  </DeckLesson>
</template>
