<script setup lang="ts">
import { defineSlide } from '#imports'
import SectionHowArt from '~/components/SectionHowArt.vue'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import factory from '../../../data/factory/factory-prs-2026-12-02.json'

const findings = snapshot.days.map(day => day.reviewFindings)

defineSlide({
  title: 'Building my software factory',
  layout: 'hero',
  chapter: 'How',
})
</script>

<template>
  <DeckSection :series="findings">
    <template #art>
      <SectionHowArt :bays="factory.weeks" />
    </template>
    Building my software factory
  </DeckSection>
</template>
