<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Open-source?',
  layout: 'hero',
  chapter: 'What next?',
})
</script>

<template>
  <p class="line deck-rise">
    Open-source<em data-owner="human">?</em>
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
