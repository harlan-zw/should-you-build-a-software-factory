<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Tests are transactional',
  layout: 'hero',
  chapter: 'Spare',
})
</script>

<template>
  <DeckLesson :n="3" :total="9">
    Tests are transactional
  </DeckLesson>
</template>
