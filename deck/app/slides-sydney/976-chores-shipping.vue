<script setup lang="ts">
import { defineSlide } from '#imports'

/** What the factory did for this group, 15 August to 29 November 2026. Sources in the notes. */
const factory = [
  { value: '417', label: 'conflicts resolved' },
  { value: '5,128', label: 'runs to get there' },
]

defineSlide({
  title: 'Did I stop fixing conflicts?',
  chapter: 'Spare',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="lg">
    Did I stop fixing conflicts?
  </DeckHeading>
  <ChoreAnswer :chores="['rebase and fix conflicts', 'make a PR', 'push it up']" :factory />
</template>
