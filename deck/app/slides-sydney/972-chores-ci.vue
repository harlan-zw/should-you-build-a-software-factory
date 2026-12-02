<script setup lang="ts">
import { defineSlide } from '#imports'

/** What the factory did for this group, 15 August to 29 November 2026. Sources in the notes. */
const factory = [
  { value: '103', label: 'merges from CI review' },
  { value: '61', label: 'broken main branches repaired' },
]

defineSlide({
  title: 'Did I stop babysitting CI?',
  chapter: 'Spare',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="lg">
    Did I stop babysitting CI?
  </DeckHeading>
  <ChoreAnswer :chores="['fix lint', 'watch CI', 'failing CI']" :factory />
</template>
