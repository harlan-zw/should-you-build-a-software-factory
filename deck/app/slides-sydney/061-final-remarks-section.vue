<script setup lang="ts">
import { defineSlide } from '#imports'
import SectionFinalArt from '~/components/SectionFinalArt.vue'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

/** Running total of merges: the work adds up. */
const cumulative = snapshot.days.reduce<number[]>((out, day) => [...out, (out.at(-1) ?? 0) + day.merged], [])

defineSlide({
  title: 'So, what next?',
  layout: 'hero',
  chapter: 'What next?',
})
</script>

<template>
  <DeckSection :series="cumulative">
    <template #art>
      <SectionFinalArt :days="snapshot.days" />
    </template>
    So, what next?
  </DeckSection>
</template>
