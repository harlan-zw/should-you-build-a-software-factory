<script setup lang="ts">
import { defineSlide } from '#imports'
import SectionLearningsArt from '~/components/SectionLearningsArt.vue'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const fixes = snapshot.days.map(day => day.fixCommits)
const { findingScores } = snapshot

defineSlide({
  title: 'What did I learn?',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckSection :series="fixes">
    <template #art>
      <SectionLearningsArt :scores="findingScores.byScore" :line="findingScores.blockingAbove" />
    </template>
    What did I learn?
  </DeckSection>
</template>
