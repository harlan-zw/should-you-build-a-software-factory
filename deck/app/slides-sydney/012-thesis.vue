<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Shipped up, your attention down',
  layout: 'hero',
  chapter: 'The question',
  notes: `0:20 → 0:35

Say the line. Pause. Let it sit before the next slide.

Say
That's the talk. A software factory lets you ship more, with less of your attention. More, not faster: you'll see what it does to speed.`,
})
</script>

<template>
  <div class="thesis">
    <p class="line deck-rise">
      <span class="arrow" aria-label="Up">↑</span> shipped
    </p>
    <p class="line attention deck-rise" :style="{ '--i': 1 }">
      <span class="arrow" aria-label="Down">↓</span> your attention
    </p>
  </div>
</template>

<style scoped>
.thesis {
  display: grid;
  gap: var(--deck-s-3);
}

.line {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-5);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

/* The arrows carry the colour language: violet is what the factory does, amber is a person's budget. */
.arrow {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-weight: 400;
}

.attention,
.attention .arrow {
  color: var(--deck-human);
}
</style>
