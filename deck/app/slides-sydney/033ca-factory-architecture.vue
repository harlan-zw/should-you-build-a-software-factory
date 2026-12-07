<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'How it works...',
  layout: 'default',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    How it works
  </DeckHeading>

  <DeckFrame
    src="/factory/index.html?theme=dark&present=1&embed=1"
    label="Software factory architecture (pulld + fleet)"
    :size="[1780, 770]"
    :scale="1"
    class="factory-frame deck-rise"
  />
</template>

<style scoped>
.factory-frame {
  margin-inline: -42px;
}
</style>
