<script setup lang="ts">
/**
 * A GitHub label as dark-mode GitHub draws it: a tinted pill in the label's own colour.
 * Names and colours come from agent-label.ts in harlan-agent-kit.
 */
const { name, color, size = 22 } = defineProps<{ name: string, color: string, size?: number }>()
</script>

<template>
  <span class="gh-label" :style="{ '--label': color, 'fontSize': `${size}px` }">{{ name }}</span>
</template>

<style scoped>
.gh-label {
  display: inline-block;
  padding: 0.18em 0.7em;
  border: 1px solid color-mix(in srgb, var(--label) 55%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--label) 22%, transparent);
  color: color-mix(in srgb, var(--label) 65%, white);
  font-family: var(--font-sans);
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}
</style>
