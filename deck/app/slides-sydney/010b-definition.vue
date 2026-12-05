<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'You\'re just single-threaded.',
  layout: 'hero',
  chapter: 'Why',
})
</script>

<template>
  <p class="line deck-rise">
    You're just <em data-owner="human">single-threaded</em>.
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
