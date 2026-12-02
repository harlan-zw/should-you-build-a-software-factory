<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const merges = snapshot.days.map(day => day.merged)

defineSlide({
  title: 'So, did it work?',
  layout: 'hero',
  chapter: 'So what',
})
</script>

<template>
  <DeckSection :series="merges">
    So, did it work?
  </DeckSection>
</template>
