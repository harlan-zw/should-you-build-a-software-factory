<script setup lang="ts">
/**
 * An act opener. The terrain is the act's own data, drawn in the title
 * slide's glyphs, and the caption says which series it is.
 */
const { series, caption } = defineProps<{ series: number[], caption: string }>()
</script>

<template>
  <UiRangeTerrain class="absolute inset-0" :series :ridges="4" :columns="96" :height="760" sun="dusk" :animate="false" fill />
  <div class="section">
    <h1 class="deck-title deck-rise" data-size="xl">
      <slot />
    </h1>
    <p class="deck-source deck-rise" :style="{ '--i': 2 }">
      {{ caption }}
    </p>
  </div>
</template>

<style scoped>
.section {
  position: relative;
  display: grid;
  gap: 28px;
  margin-bottom: auto;
  padding-top: 64px;
}

.section .deck-source {
  font-size: 22px;
}
</style>
