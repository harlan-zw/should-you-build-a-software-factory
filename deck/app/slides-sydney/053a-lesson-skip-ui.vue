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
  <DeckLesson :n="6" :total="9">
    Skip the UI
  </DeckLesson>
</template>
