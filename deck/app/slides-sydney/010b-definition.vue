<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'You must automate yourself',
  layout: 'hero',
  chapter: 'Why',
  notes: `0:35 → 0:50

The explainer for "You are the software factory". Say it dead straight, like a CEO at an all-hands.

Say
So what are you actually doing? You must automate yourself. Anything that makes you more efficient with agents, and buys back some of your attention, is a win.`,
})
</script>

<template>
  <p class="line deck-rise">
    You must automate <em data-owner="human">yourself</em>.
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
  max-width: 1500px;
}

.line em {
  color: var(--tone);
  font-style: normal;
}
</style>
