<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I tried to automate myself',
  layout: 'hero',
  chapter: 'Why',
  notes: `0:50 → 1:00

Say the line plainly. "Tried" is the honest word: it sets up how much iteration it took. Pause before the next slide.

Say
So I tried to automate myself. Here's why.`,
})
</script>

<template>
  <p class="line deck-rise">
    I tried to automate <em data-owner="human">myself</em>.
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

.line em {
  color: var(--tone);
  font-style: normal;
}
</style>
