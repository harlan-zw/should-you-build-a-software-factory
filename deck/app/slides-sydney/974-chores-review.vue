<script setup lang="ts">
import { defineSlide } from '#imports'

/** What the factory did for this group, 15 August to 29 November 2026. Sources in the notes. */
const factory = [
  { value: '8,107', label: 'Review runs' },
  { value: '1,106', label: 'fixes pushed by Repair' },
]

defineSlide({
  title: 'Did I stop asking for reviews?',
  chapter: 'Spare',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="lg">
    Did I stop asking for reviews?
  </DeckHeading>
  <ChoreAnswer :chores="['adversarial review', 'address review comments']" :factory />
</template>
