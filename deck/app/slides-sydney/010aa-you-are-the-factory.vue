<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'You are the software factory...',
  layout: 'hero',
  chapter: 'Why',
  notes: `0:25 → 0:35

Point at the room on "You".

Say
Here's the thing. You already have a software factory. It's you. Every PR you babysit, every check you run by hand, every time you tell an agent the same thing again. That's factory work, done by a person.`,
})
</script>

<template>
  <p class="line deck-rise">
    <em data-owner="human">You</em> are the software factory...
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
