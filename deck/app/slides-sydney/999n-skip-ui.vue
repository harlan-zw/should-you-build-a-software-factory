<script setup lang="ts">
import { defineSlide } from '#imports'

/** Deadpan smash-cut right after The board: you don't need to build a UI for this. */
defineSlide({
  title: 'Skip the UI',
  layout: 'hero',
  chapter: 'Spare',
})
</script>

<template>
  <p class="line deck-rise">
    Skip the UI.
  </p>
</template>

<style scoped>
.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}
</style>
