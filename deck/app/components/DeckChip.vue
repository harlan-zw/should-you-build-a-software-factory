<script setup lang="ts">
import type { Owner } from '~/utils/owner'

/**
 * A label that carries an owner. Factory chips show a dither swatch, a
 * person's chip is flat amber, neutral chips show a faint swatch. Replaces
 * the rounded pill.
 */
const { owner = 'neutral', mono = false, size = 'meta' } = defineProps<{ owner?: Owner, mono?: boolean, size?: 'meta' | 'small' | 'body' | 'lead' }>()
</script>

<template>
  <span class="chip" :data-owner="owner" :data-mono="mono || undefined" :style="{ '--chip-fs': `var(--deck-fs-${size})` }">
    <span class="swatch" :class="owner === 'factory' ? 'deck-tex' : ''" :data-d="owner === 'factory' ? 2 : undefined" aria-hidden="true" />
    <span class="text"><slot /></span>
  </span>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  padding: 6px var(--deck-s-3) 6px 6px;
  border: 1px solid color-mix(in oklab, var(--tone) 40%, var(--ui-border));
  border-radius: var(--deck-radius-chip);
  color: var(--ui-text-toned);
  font-size: var(--chip-fs);
  line-height: 1.2;
  white-space: nowrap;
}

.chip[data-mono] {
  font-family: var(--font-mono);
}

.chip[data-owner='human'] {
  border-color: var(--tone);
  color: var(--tone);
}

.swatch {
  display: block;
  width: 1.1em;
  height: 1.1em;
}

.chip:not([data-owner='factory']) .swatch {
  background: var(--tone);
}

.chip[data-owner='neutral'] .swatch {
  background: color-mix(in oklab, var(--tone) 35%, transparent);
}

.chip[data-owner='room'] .swatch {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--tone);
}
</style>
