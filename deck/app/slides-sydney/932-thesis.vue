<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Shipped up, your attention down',
  layout: 'hero',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026 after the story interview. Kept for its visual.

Read the two arrows, then point at the question mark and leave it open. The talk fills it in, and the closing slide shows the finished equation.

Say
Because it lets you ship more, with less of your attention. But something else moves too, and that's what this talk is about. Hold on to that question mark.`,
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
    <p class="line open deck-rise" :style="{ '--i': 2 }">
      <span class="arrow" aria-label="Up or down">↕</span> ?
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

/* The open term: what else moves. Left dim on purpose; the closing slide resolves it. */
.open,
.open .arrow {
  color: var(--ui-text-dimmed);
}
</style>
