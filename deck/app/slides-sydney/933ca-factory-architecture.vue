<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'How it works...',
  layout: 'center',
  chapter: 'Spare',
  loop: 'factory',
})
</script>

<template>
  <DeckFrame
    src="/factory/index.html?theme=dark&present=1&embed=1"
    label="Harlan GitHub Agent software factory architecture"
    :size="[1696, 1025]"
    :scale="0.87"
    class="factory-frame deck-rise"
  />
</template>

<style scoped>
.factory-frame {
  margin-inline: auto;
}
</style>
