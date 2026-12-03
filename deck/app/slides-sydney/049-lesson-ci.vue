<script setup lang="ts">
import { defineSlide } from '#imports'

/** The CI lesson: agents push far more often than people, and every push runs GitHub Actions. The next two slides show the bill and the runner. */
defineSlide({
  title: 'Agents run a lot of CI',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckLesson :n="4" :total="9">
    Agents run a lot of CI
  </DeckLesson>
</template>
