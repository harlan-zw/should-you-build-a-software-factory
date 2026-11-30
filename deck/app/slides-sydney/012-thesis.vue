<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Software factory = ship more, with less of your attention',
  layout: 'hero',
  chapter: 'The question',
  notes: `0:20 → 0:35

Say the line. Pause. Let it sit before the next slide.

Say
That's the talk. A software factory lets you ship more, with less of your attention. More, not faster: you'll see what it does to speed.`,
})
</script>

<template>
  <DeckHeading size="xl">
    Software factory =<br>ship more, with less of <span class="attention">your attention</span>
  </DeckHeading>
</template>

<style scoped>
/* Attention is a person's budget, so it takes the amber used across the talk. */
.attention {
  color: var(--deck-human);
  white-space: nowrap;
}
</style>
