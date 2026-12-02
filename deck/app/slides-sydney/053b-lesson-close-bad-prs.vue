<script setup lang="ts">
import { defineSlide } from '#imports'

/** The lesson on closing pull requests. The next slide gives the reason: agents overfit. */
defineSlide({
  title: 'Closing bad PRs is difficult but essential',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckLesson :n="7" :total="8">
    Closing bad PRs is difficult but essential
  </DeckLesson>
</template>
