<script setup lang="ts">
import { defineSlide } from '#imports'
import SectionNextArt from '~/components/SectionNextArt.vue'
import closed from '../../../data/github/closed-prs-2026-12-02.json'
import merges from '../../../data/github/merges-2026-12-02.json'

const weekly = merges.weeks.map(week => week.merged)

defineSlide({
  title: 'What’s next for my factory?',
  layout: 'hero',
  chapter: 'What\'s next',
})
</script>

<template>
  <DeckSection :series="weekly">
    <template #art>
      <SectionNextArt :weeks="merges.weeks" :months="closed.months" />
    </template>
    What’s next for my factory?
  </DeckSection>
</template>
