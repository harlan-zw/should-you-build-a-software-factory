<script setup lang="ts">
import { defineSlide } from '#imports'

/** The measuring lesson. The next slide shows four numbers I tried, and the catch in each. */
defineSlide({
  title: 'Measuring is difficult',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckLesson :n="3" :total="5">
    Measuring is difficult
  </DeckLesson>
</template>
