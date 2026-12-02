<script setup lang="ts">
import { defineSlide } from '#imports'

/** Lesson: Review finds plenty, and most of it does not matter. The next slide shows the scores. */
defineSlide({
  title: 'Most review findings aren’t that important',
  layout: 'hero',
  chapter: 'Learnings',
  loop: 'review',
})
</script>

<template>
  <DeckLesson :n="2" :total="8">
    Most review findings aren’t that important
  </DeckLesson>
</template>
