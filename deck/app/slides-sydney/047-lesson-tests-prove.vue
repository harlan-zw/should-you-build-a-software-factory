<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Tests are transactional',
  layout: 'hero',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckLesson :n="1" :total="5">
    Tests are transactional
  </DeckLesson>
</template>
