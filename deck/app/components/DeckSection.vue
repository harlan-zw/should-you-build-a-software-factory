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
    <h1 class="deck-title deck-rise title">
      <slot />
    </h1>
    <p class="deck-rise" :style="{ '--i': 2 }">
      <DeckChip owner="factory" mono>
        {{ caption }}
      </DeckChip>
    </p>
  </div>
</template>

<style scoped>
.section {
  position: relative;
  display: grid;
  justify-items: start;
  gap: var(--deck-s-5);
  margin-bottom: auto;
  padding-top: var(--deck-s-7);
}

.title {
  font-size: var(--deck-fs-hero);
  line-height: 0.98;
}
</style>
