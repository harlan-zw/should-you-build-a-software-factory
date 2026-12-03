<script setup lang="ts">
import { defineSlide } from '#imports'

/** Why bad PRs need closing: an agent fits its fix to the exact problem it was shown. */
defineSlide({
  title: 'Agents can overfit problems',
  layout: 'hero',
  chapter: 'Spare',
})
</script>

<template>
  <div class="overfit">
    <p class="line deck-rise">
      Agents can overfit
    </p>
    <p class="line factory deck-rise" :style="{ '--i': 1 }">
      problems.
    </p>
  </div>
</template>

<style scoped>
.overfit {
  display: grid;
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
}

/* The agents' work, in the factory's colour. */
.factory {
  color: var(--deck-factory);
}
</style>
