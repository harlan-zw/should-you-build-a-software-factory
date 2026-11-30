<script setup lang="ts">
import type { Owner } from '~/utils/owner'

export interface DeckStep {
  title: string
  detail?: string
  owner?: Owner
  /** A number that the slide refers to, e.g. a mark on a screenshot. */
  n?: number
}

/**
 * A list of steps. The mark says who acts. When a step carries `n`, the mark
 * becomes a numbered cell so it can point at the same number elsewhere.
 */
const { steps, direction = 'column' } = defineProps<{ steps: DeckStep[], direction?: 'column' | 'row' }>()
</script>

<template>
  <ol class="steps" :data-direction="direction">
    <li v-for="(step, index) in steps" :key="step.title" class="step deck-rise" :data-owner="step.owner ?? 'factory'" :style="{ '--i': index + 1 }">
      <span v-if="step.n != null" class="num" aria-hidden="true">{{ step.n }}</span>
      <DeckOwnerMark v-else :owner="step.owner ?? 'factory'" />
      <span class="text">
        <strong>{{ step.title }}</strong>
        <span v-if="step.detail" class="deck-label block">{{ step.detail }}</span>
      </span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: grid;
  gap: var(--deck-s-6);
}

.steps[data-direction='row'] {
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: var(--deck-s-5);
}

.step {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  align-items: start;
  gap: var(--deck-s-4);
}

.step strong {
  display: block;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1.12;
}

.step[data-owner='human'] strong {
  color: var(--tone);
}

.step .deck-label {
  margin-top: 4px;
}

.step :deep(.mark) {
  margin-top: 8px;
}

.num {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-top: 6px;
  background: var(--ui-text-highlighted);
  color: var(--ui-bg);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 500;
}
</style>
