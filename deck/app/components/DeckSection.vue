<script setup lang="ts">
/**
 * An act opener. The terrain is the act's own data, drawn in the title
 * slide's glyphs. The optional caption says which series it is; the main run
 * leaves it to the speaker. A section can pass its own drawing in the `art` slot instead of the terrain;
 * the slot fills the slide behind the title.
 */
const { series, caption } = defineProps<{ series: number[], caption?: string }>()
</script>

<template>
  <div v-if="$slots.art" class="art">
    <slot name="art" />
  </div>
  <UiRangeTerrain v-else class="absolute inset-0" :series :ridges="4" :columns="96" :height="760" sun="dusk" :animate="false" fill />
  <div class="section">
    <h1 class="deck-title deck-rise title">
      <slot />
    </h1>
    <p v-if="caption" class="deck-rise" :style="{ '--i': 2 }">
      <DeckChip owner="factory" mono>
        {{ caption }}
      </DeckChip>
    </p>
  </div>
</template>

<style scoped>
.art {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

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
