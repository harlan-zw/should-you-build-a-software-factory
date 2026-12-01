<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I built a software factory to scale my attention, at the price of speed and money',
  layout: 'hero',
  chapter: 'Out of credits',
  notes: `3:25 → 3:45

The room console QR stays in the corner. Say the line, then the second line. It turns the problem into the plan for the rest of the talk.

Say
I wanted to stop telling agents to do the obvious parts of my workflow, so I could focus on other work. So I built a software factory to scale my attention, and I pay for it in speed and money. It's built around how I work. Yours would look different. Here's what I built.`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="xl">
    I built a software factory to scale <span class="attention">my attention</span>
  </DeckHeading>
  <p class="price deck-rise" :style="{ '--i': 1 }">
    at the price of speed and money
  </p>
</template>

<style scoped>
/* Attention is a person's budget, so it is amber. */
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
