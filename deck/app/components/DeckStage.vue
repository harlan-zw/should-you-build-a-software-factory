<script setup lang="ts">
import { useElementSize } from '@vueuse/core'
import { computed, useTemplateRef } from 'vue'

/** Scales a 1920x1080 canvas to fit its container, letterboxed. */
const host = useTemplateRef<HTMLElement>('host')
const { width, height } = useElementSize(host)
const scale = computed(() => Math.min(width.value / 1920, height.value / 1080) || 1)
</script>

<template>
  <div ref="host" class="deck-stage">
    <div class="deck-canvas" :style="{ transform: `translate(-50%, -50%) scale(${scale})` }">
      <slot />
    </div>
  </div>
</template>

<style>
.deck-stage {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--ui-bg);
}
.deck-canvas {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 1920px;
  height: 1080px;
  transform-origin: center;
}
</style>
