<script setup lang="ts">
import { defineSlide } from '#imports'

// Money is what the factory spends. Attention and speed are a person's, so they are amber.
const budgets = [
  { owner: 'factory', title: 'Money', detail: 'Tokens, plans, CI minutes, hardware' },
  { owner: 'human', title: 'Attention', detail: 'My review time and merge calls' },
  { owner: 'human', title: 'Speed', detail: 'How long a fix waits before it ships' },
] as const

defineSlide({
  title: 'Money, attention, speed',
  layout: 'hero',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026 after the story interview. Kept for its visual.

Point down the three words. Pause on the last two.

Say
Three budgets. Money: tokens, plans, CI minutes, hardware. Attention: my review time and merge calls. Speed: how long a fix waits before it ships. You spend two to buy one.

If asked
Violet marks what the factory spends. Amber marks what only a person can spend. That colour rule holds for the whole talk.`,
})
</script>

<template>
  <ul class="budgets">
    <li v-for="(budget, index) in budgets" :key="budget.title" class="budget deck-rise" :data-owner="budget.owner" :style="{ '--i': index }">
      <span class="swatch" :class="budget.owner === 'factory' ? 'deck-tex' : ''" :data-d="budget.owner === 'factory' ? 2 : undefined" aria-hidden="true" />
      <strong>{{ budget.title }}</strong>
      <span class="deck-label">{{ budget.detail }}</span>
    </li>
  </ul>
</template>

<style scoped>
.budgets {
  display: grid;
  gap: var(--deck-s-7);
}

.budget {
  display: grid;
  grid-template-columns: 96px auto minmax(0, 1fr);
  align-items: center;
  column-gap: var(--deck-s-6);
}

.swatch {
  width: 96px;
  height: 96px;
}

.budget[data-owner='human'] .swatch {
  background: var(--tone);
}

.budget strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.budget[data-owner='human'] strong {
  color: var(--tone);
}

.budget .deck-label {
  align-self: end;
  padding-bottom: 14px;
  font-size: var(--deck-fs-body);
}
</style>
