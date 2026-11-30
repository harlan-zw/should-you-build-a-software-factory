<script setup lang="ts">
/**
 * The talk mark: three stacks of factory work rise to one amber bar, the
 * merge gate. Drawn with opacity steps, because dither turns to mush under
 * 24 px. Decorative unless a label is given.
 */
const { label } = defineProps<{ label?: string }>()

const OPACITY = [1, 0.78, 0.55, 0.32]
const columns = [{ x: 1, h: 4 }, { x: 4, h: 6 }, { x: 7, h: 3 }]
const cells = columns.flatMap(c => Array.from({ length: c.h }, (_, i) => ({
  x: c.x,
  y: 9 - (i + 1) * 1.1 + 0.1,
  opacity: OPACITY[Math.min(3, Math.floor(i * 4 / 6))],
})))
</script>

<template>
  <svg viewBox="0 0 10 10" class="gate" :role="label ? 'img' : undefined" :aria-label="label" :aria-hidden="label ? undefined : 'true'">
    <rect x="1" y="1" width="8" height="1.2" class="me" />
    <rect v-for="(c, i) in cells" :key="i" :x="c.x" :y="c.y" width="2" height="1" class="fac" :style="{ opacity: c.opacity }" />
  </svg>
</template>

<style scoped>
.gate {
  display: block;
}

.me {
  fill: var(--deck-human);
}

.fac {
  fill: var(--deck-factory);
}
</style>
