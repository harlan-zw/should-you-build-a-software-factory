<script setup lang="ts">
/**
 * Work travelling between two steps: a row of factory cells that steps one
 * cell at a time, ending in a solid cell. Stepped, never eased.
 */
const { direction = 'right' } = defineProps<{ direction?: 'right' | 'left' | 'down' }>()
</script>

<template>
  <span class="link" :data-direction="direction" aria-hidden="true">
    <span class="link-cells" />
    <span class="link-end" />
  </span>
</template>

<style scoped>
.link {
  --cell: 8px;
  position: relative;
  display: flex;
  flex: 0 0 72px;
  align-items: center;
  align-self: center;
  gap: var(--cell);
  width: 72px;
  height: 12px;
}

.link[data-direction='left'] {
  transform: scaleX(-1);
}

.link[data-direction='down'] {
  flex-basis: 56px;
  flex-direction: column;
  justify-self: center;
  width: 12px;
  height: 56px;
}

.link-cells {
  flex: 1;
  align-self: stretch;
  margin-block: 2px;
  background: repeating-linear-gradient(90deg, var(--deck-factory) 0 var(--cell), transparent var(--cell) calc(var(--cell) * 2));
  opacity: 0.6;
}

.link[data-direction='down'] .link-cells {
  margin-block: 0;
  margin-inline: 2px;
  background: repeating-linear-gradient(180deg, var(--deck-factory) 0 var(--cell), transparent var(--cell) calc(var(--cell) * 2));
}

.link-end {
  flex: none;
  width: 12px;
  height: 12px;
  background: var(--deck-factory);
}

@media (prefers-reduced-motion: no-preference) {
  .link-cells {
    animation: link-step 1.2s steps(2) infinite;
  }

  .link[data-direction='down'] .link-cells {
    animation-name: link-step-down;
  }
}

@keyframes link-step {
  to {
    background-position: calc(var(--cell) * 2) 0;
  }
}

@keyframes link-step-down {
  to {
    background-position: 0 calc(var(--cell) * 2);
  }
}
</style>
