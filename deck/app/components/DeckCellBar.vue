<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { computed } from 'vue'

/**
 * A bar drawn as cells. Whole cells are solid. The last cell carries the
 * remainder as ░ ▒ ▓ density. Empty slots keep a dot, so the scale stays visible.
 * People's bars stay flat: amber never wears the texture.
 */
const { value, max, cells = 20, owner = 'factory', label } = defineProps<{
  value: number
  max: number
  cells?: number
  owner?: Owner
  /** Accessible name for the bar, e.g. "163 of 531 merges". */
  label?: string
}>()

const units = computed(() => Math.max(0, Math.min(cells, value / max * cells)))

const items = computed(() => Array.from({ length: cells }, (_, i) => {
  const fill = Math.max(0, Math.min(1, units.value - i))
  if (fill >= 0.999)
    return { kind: 'full' as const, d: 4 }
  if (fill > 0.08)
    return { kind: 'part' as const, d: fill > 0.66 ? 3 : fill > 0.33 ? 2 : 1, fill }
  return { kind: 'empty' as const, d: 0 }
}))
</script>

<template>
  <span class="cell-bar" :data-owner="owner" role="img" :aria-label="label ?? `${value} of ${max}`" :style="{ '--cells': cells }">
    <span
      v-for="(item, index) in items"
      :key="index"
      class="cell"
      :class="[item.kind, owner === 'factory' && item.kind !== 'empty' ? 'deck-tex' : '']"
      :data-d="owner === 'factory' ? item.d : undefined"
      :style="item.kind === 'part' && owner !== 'factory' ? { opacity: item.fill } : undefined"
    />
  </span>
</template>

<style scoped>
.cell-bar {
  display: grid;
  grid-template-columns: repeat(var(--cells), minmax(0, 1fr));
  gap: var(--cell-gap, 6px);
  height: var(--cell-h, 28px);
}

.cell {
  position: relative;
  display: block;
}

.cell-bar:not([data-owner='factory']) .cell.full,
.cell-bar:not([data-owner='factory']) .cell.part {
  background: var(--tone);
}

/* The room is plain ink: outlined cells, never filled. */
.cell-bar[data-owner='room'] .cell.full,
.cell-bar[data-owner='room'] .cell.part {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--tone);
}

.cell.empty::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}
</style>
