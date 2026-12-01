<script setup lang="ts">
import { defineSlide } from '#imports'

// The opening equation, finished. The factory's work is violet; what a person spends is amber.
const terms = [
  { arrow: '↑', word: 'shipped', owner: 'factory' },
  { arrow: '↓', word: 'your attention', owner: 'human' },
  { arrow: '↓', word: 'speed', owner: 'human' },
  { arrow: '↑', word: 'money', owner: 'factory' },
] as const

defineSlide({
  title: 'The equation, resolved',
  layout: 'hero',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026 after the story interview. Kept for its visual.

Point back to the opening question mark. Read the four arrows, then the last line.

Say
Remember the question mark? Here it is filled in. More shipped, less of my attention. Paid for in speed and money. It's worth it when the factory is shaped like you.`,
})
</script>

<template>
  <div class="resolved">
    <p v-for="(term, index) in terms" :key="term.word" class="line deck-rise" :data-owner="term.owner" :style="{ '--i': index }">
      <span class="arrow" aria-hidden="true">{{ term.arrow }}</span> {{ term.word }}
    </p>
    <p class="verdict deck-rise" :style="{ '--i': terms.length }">
      Worth it when it's shaped like you.
    </p>
  </div>
</template>

<style scoped>
.resolved {
  display: grid;
  gap: var(--deck-s-2);
}

.line {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-4);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.arrow {
  color: var(--tone);
  font-family: var(--font-mono);
  font-weight: 400;
}

.line[data-owner='human'] {
  color: var(--tone);
}

.verdict {
  margin-top: var(--deck-s-6);
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}
</style>
