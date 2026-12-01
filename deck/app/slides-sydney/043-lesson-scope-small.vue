<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Scope it small. Keep the keys.',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `12:55 → 13:10

Learning 2 of 7. Say the line. Move on.

Say
Give the factory a small scope, and keep control of what it can touch.`,
})
</script>

<template>
  <DeckLesson :n="2" :total="7">
    Scope it small. Keep the keys.
  </DeckLesson>
</template>
