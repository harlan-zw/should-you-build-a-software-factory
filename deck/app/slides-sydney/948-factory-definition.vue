<script setup lang="ts">
import type { DeckRailStation } from '~/components/DeckRail.vue'
import { defineSlide } from '#imports'

/** How it runs, not what it shipped: the counts wait for So what. */
const steps: DeckRailStation[] = [
  { title: 'Queue', detail: 'Triage the GitHub issue', owner: 'factory' },
  { title: 'Code', detail: 'Edit in its own worktree', owner: 'factory' },
  { title: 'Review ↔ Repair', detail: 'Check, fix, check again', owner: 'factory', loop: true },
  { title: 'I decide', detail: 'Merge or wait', owner: 'human' },
]

defineSlide({
  title: 'From an issue to my merge decision',
  chapter: 'Spare',
  loop: 'factory',
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="md">
    From an issue to my merge decision
  </DeckHeading>
  <DeckRail :stations="steps" label="An issue enters GitHub, gets triaged, and moves through an isolated checkout and Review before a human merge decision" />
</template>
