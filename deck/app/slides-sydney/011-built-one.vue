<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I built one.',
  layout: 'hero',
  chapter: 'Out of credits',
  notes: `0:20 → 0:35

Say the line. Pause before the next slide.

Say
I built one.`,
})
</script>

<template>
  <p class="line deck-rise">
    I built one.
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
