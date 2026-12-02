<script setup lang="ts">
import type { DeckFlowStep } from '~/components/DeckFlow.vue'
import { defineSlide } from '#imports'

const steps: DeckFlowStep[] = [
  { icon: 'i-lucide-circle-dot', title: 'Issues', detail: 'I choose what to take on', owner: 'me' },
  { icon: 'i-lucide-git-pull-request', title: 'Pull requests', detail: 'The factory prepares and checks the change', owner: 'factory' },
  { icon: 'i-lucide-git-merge', title: 'Merge decision', detail: 'I decide what ships', owner: 'me' },
]

defineSlide({
  title: 'My GitHub workflow',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    My GitHub workflow
  </DeckHeading>
  <DeckFlow :steps label="I choose the issues. The factory prepares the pull request. I decide what merges." />
</template>
