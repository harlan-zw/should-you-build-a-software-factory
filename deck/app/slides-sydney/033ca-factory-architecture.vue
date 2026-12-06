<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'How it works...',
  layout: 'center',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckFrame
    src="/factory/index.html?theme=dark&present=1&embed=1"
    label="Software factory architecture (pulld + fleet)"
    :size="[1760, 960]"
    :scale="0.94"
    class="factory-frame deck-rise"
  />
</template>

<style scoped>
.factory-frame {
  margin-inline: auto;
}
</style>
