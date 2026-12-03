<script setup lang="ts">
import { defineSlide } from '#imports'

/** What the factory did for this group, 15 August to 29 November 2026. Sources in the notes. */
const factory = [
  { value: '1,504', label: 'scheduled runs completed' },
]

defineSlide({
  title: 'Did I stop nudging agents?',
  chapter: 'Spare',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="lg">
    Did I stop nudging agents?
  </DeckHeading>
  <ChoreAnswer :chores="['nudge the agent', 'ask what next', 'close it off']" :factory />
</template>
