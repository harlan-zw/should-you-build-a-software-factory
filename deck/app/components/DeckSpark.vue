<script setup lang="ts">
import { computed } from 'vue'

/** Word-sized daily columns. No axes: the number beside it carries the scale. */
const { values, height = 64 } = defineProps<{ values: number[], height?: number }>()

const peak = computed(() => Math.max(1, ...values))
const columns = computed(() => values.map((value, index) => ({
  x: index,
  height: value / peak.value * height,
})))
</script>

<template>
  <svg class="spark" :viewBox="`0 0 ${values.length} ${height}`" preserveAspectRatio="none" aria-hidden="true">
    <rect
      v-for="column in columns"
      :key="column.x"
      class="deck-grow-y"
      :style="{ '--i': column.x }"
      :x="column.x + 0.15"
      :y="height - column.height"
      width="0.7"
      :height="column.height"
    />
  </svg>
</template>

<style scoped>
.spark {
  display: block;
  width: 100%;
  height: v-bind('`${height}px`');
  fill: var(--deck-factory);
}
</style>
