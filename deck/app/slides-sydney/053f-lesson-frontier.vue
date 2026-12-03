<script setup lang="ts">
import { defineSlide } from '#imports'

/** Lesson: vendors keep shipping the parts of my factory. The next slide shows when. */
defineSlide({
  title: 'The frontier moves quickly',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckLesson :n="8" :total="9">
    The frontier moves quickly
  </DeckLesson>
</template>
