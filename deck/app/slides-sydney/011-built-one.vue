<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I built one.',
  layout: 'hero',
  chapter: 'Why',
  notes: `0:15 → 0:25

Say the line. Pause before the next slide.

Say
I built one. Here's why.`,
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
