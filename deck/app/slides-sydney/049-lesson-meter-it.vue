<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Meter it before it meters you',
  layout: 'hero',
  chapter: 'Learnings',
  notes: `12:35 → 12:50

Learning 5 of 7. Say the line. Move on.

Say
Put a meter on every cost before the bill shows up.`,
})
</script>

<template>
  <DeckLesson :n="5" :total="7">
    Meter it before it meters you
  </DeckLesson>
</template>
