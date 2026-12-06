<script setup lang="ts">
import { defineSlide } from '#imports'
import SectionLearningsArt from '~/components/SectionLearningsArt.vue'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const fixes = snapshot.days.map(day => day.fixCommits)
const { findingScores } = snapshot

defineSlide({
  title: 'Lessons',
  layout: 'hero',
  chapter: 'Lessons',
})
</script>

<template>
  <DeckSection :series="fixes">
    <template #art>
      <SectionLearningsArt :scores="findingScores.byScore" :line="findingScores.blockingAbove" />
    </template>
    Lessons
  </DeckSection>
</template>
