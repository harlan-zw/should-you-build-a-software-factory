<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I built a software factory to scale my attention, at the price of speed and money',
  layout: 'hero',
  chapter: 'The question',
  notes: `1:40 → 1:55

Say the line. It opens everything that follows: my problem, what I bought, what it cost.

Say
So that's the frame. I built a software factory to scale my attention, and I pay for it in speed and money. Here's the trade.`,
})
</script>

<template>
  <DeckHeading size="xl">
    I built a software factory to scale <span class="attention">my attention</span>
  </DeckHeading>
  <p class="price deck-rise" :style="{ '--i': 1 }">
    at the price of speed and money
  </p>
</template>

<style scoped>
/* Attention is a person's budget, so it takes the amber from the budgets slide. */
.attention {
  color: var(--deck-human);
}

.price {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}
</style>
