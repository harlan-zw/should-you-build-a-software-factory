<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I built a software factory to spend less of my attention',
  layout: 'hero',
  chapter: 'The question',
  notes: `1:40 → 1:55

Say the line. It opens everything that follows: my problem, what I bought, what it cost.

Say
So that's the frame. I built a software factory to spend less of my attention. Here's where my attention was going.`,
})
</script>

<template>
  <DeckHeading size="xl">
    I built a software factory to spend less of <span class="attention">my attention</span>
  </DeckHeading>
</template>

<style scoped>
/* Attention is a person's budget, so it takes the amber from the budgets slide. */
.attention {
  color: var(--deck-human);
}
</style>
