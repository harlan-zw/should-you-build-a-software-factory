<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'You are a software factory.',
  layout: 'hero',
  chapter: 'Why',
})
</script>

<template>
  <DeckAtmosphere palette="dawn" edge="bottom-right" intensity="subtle" />
  <p class="line deck-rise">
    <em data-owner="human">You</em> are a software factory.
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
