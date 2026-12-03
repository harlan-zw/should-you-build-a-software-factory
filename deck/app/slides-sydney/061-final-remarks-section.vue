<script setup lang="ts">
import { defineSlide } from '#imports'
import SectionFinalArt from '~/components/SectionFinalArt.vue'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

/** Running total of merges: the work adds up. */
const cumulative = snapshot.days.reduce<number[]>((out, day) => [...out, (out.at(-1) ?? 0) + day.merged], [])

defineSlide({
  title: 'Final remarks',
  layout: 'hero',
  chapter: 'Final remarks',
})
</script>

<template>
  <DeckSection :series="cumulative">
    <template #art>
      <SectionFinalArt :days="snapshot.days" />
    </template>
    Final remarks
  </DeckSection>
</template>
