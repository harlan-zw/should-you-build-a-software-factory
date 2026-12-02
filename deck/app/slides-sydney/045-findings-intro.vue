<script setup lang="ts">
import { defineSlide } from '#imports'

/** Sets up the next slide: Review finds plenty, and most of it does not matter. */
defineSlide({
  title: 'Most review findings aren’t that important',
  layout: 'hero',
  chapter: 'Learnings',
  loop: 'review',
})
</script>

<template>
  <div class="intro">
    <p class="line deck-rise">
      Most review findings
    </p>
    <p class="line quiet deck-rise" :style="{ '--i': 1 }">
      aren’t that important.
    </p>
  </div>
</template>

<style scoped>
.intro {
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

/* The factory's findings: its colour, dimmed, because most of them can wait. */
.quiet {
  color: color-mix(in oklab, var(--deck-factory) 70%, transparent);
}
</style>
