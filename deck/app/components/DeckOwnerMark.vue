<script setup lang="ts">
import type { Owner } from '~/utils/owner'

/**
 * Says who acts at a step. The factory gets a textured cell. A person gets a
 * flat amber bar. The room gets an outlined cell. Neutral gets a faint cell.
 */
const { owner = 'factory', size = 40 } = defineProps<{ owner?: Owner, size?: number }>()
</script>

<template>
  <span class="mark" :data-owner="owner" :style="{ '--size': `${size}px` }" aria-hidden="true">
    <span v-if="owner === 'factory'" class="deck-tex" data-d="3" />
    <span v-else />
  </span>
</template>

<style scoped>
.mark {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: var(--size);
  height: var(--size);
}

.mark > span {
  display: block;
  width: 100%;
  height: 100%;
}

.mark[data-owner='human'] > span {
  height: 40%;
  background: var(--tone);
}

.mark[data-owner='room'] > span {
  box-shadow: inset 0 0 0 2px var(--tone);
}

.mark[data-owner='neutral'] > span {
  background: color-mix(in oklab, var(--tone) 35%, transparent);
}
</style>
