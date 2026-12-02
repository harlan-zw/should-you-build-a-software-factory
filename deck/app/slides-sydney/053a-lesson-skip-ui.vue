<script setup lang="ts">
import { defineSlide } from '#imports'

/** The UI lesson. */
defineSlide({
  title: 'Skip the UI',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckLesson :n="4" :total="5">
    Skip the UI
  </DeckLesson>
</template>
