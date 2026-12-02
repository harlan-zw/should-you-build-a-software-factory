<script setup lang="ts">
import { defineSlide } from '#imports'
import SectionSoWhatArt from '~/components/SectionSoWhatArt.vue'
import merges from '../../../data/github/merges-2026-12-02.json'

const weeks = merges.weeks
const series = weeks.map(week => week.merged)

defineSlide({
  title: 'So, did it work?',
  layout: 'hero',
  chapter: 'So what',
})
</script>

<template>
  <DeckSection :series>
    <template #art>
      <SectionSoWhatArt :weeks start="2026-08-15" />
    </template>
    So, did it work?
  </DeckSection>
</template>
