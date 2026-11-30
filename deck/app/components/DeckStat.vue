<script setup lang="ts">
import type { Owner } from '~/utils/owner'

/**
 * A figure. Display numerals, an optional account line above, and an optional
 * cell strip that shows a share. Four sizes, from the type scale.
 */
const { value, unit, label, share, size = 'md', owner = 'factory', cells = 25 } = defineProps<{
  value: string | number
  unit?: string
  /** Account line above the figure, e.g. "Review + Repair · share of quota". */
  label?: string
  /** 0 to 100. Draws a cell strip under the figure. */
  share?: number
  size?: 'sm' | 'md' | 'lg' | 'xl'
  owner?: Owner
  cells?: number
}>()
</script>

<template>
  <div class="stat" :data-size="size">
    <span v-if="label" class="deck-eyebrow">{{ label }}</span>
    <b class="deck-fig">{{ value }}<small v-if="unit">{{ unit }}</small></b>
    <DeckCellBar v-if="share != null" class="strip" :value="share" :max="100" :cells :owner :label="`${share}%`" />
    <span v-if="$slots.default" class="deck-label"><slot /></span>
  </div>
</template>

<style scoped>
.stat {
  display: grid;
  gap: var(--deck-s-3);
  align-content: start;
}

.stat[data-size='sm'] .deck-fig {
  font-size: var(--deck-fs-card);
}

.stat[data-size='md'] .deck-fig {
  font-size: var(--deck-fs-stat);
}

.stat[data-size='lg'] .deck-fig {
  font-size: var(--deck-fs-stat-lg);
}

.stat[data-size='xl'] .deck-fig {
  font-size: var(--deck-fs-hero);
}

.strip {
  --cell-h: 16px;
  --cell-gap: 5px;
  margin-top: var(--deck-s-1);
}
</style>
