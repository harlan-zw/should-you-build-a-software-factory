<script setup lang="ts">
import { defineSlide } from '#imports'
import attention from '../../../data/github/attention-2026-12-02.json'

/**
 * The mirror of "What does my day look like?", with the factory on (September to November 2026).
 * Issues and PRs are measured across everything I maintain, public and private, everyone included
 * (data/github/attention-2026-12-02.json). The rest name who handles them now: the factory's routines
 * (CI review, Sentry and daily check-ins) or still me.
 */
const now = attention.periods.find(period => period.period === 'factory')!
const perDay = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 0 })

const sources = [
  { label: 'GitHub issues', icon: 'i-lucide-circle-dot', value: `~${perDay.format(now.issue.perDay)}`, unit: 'a day', owner: 'factory' },
  { label: 'GitHub PRs', icon: 'i-lucide-git-pull-request', value: `~${perDay.format(now.pr.perDay)}`, unit: 'a day', owner: 'factory' },
  { label: 'CI failures', icon: 'i-lucide-circle-x', value: 'Factory', owner: 'factory' },
  { label: 'Sentry bugs', icon: 'i-simple-icons-sentry', value: 'Factory', owner: 'factory' },
  { label: 'Discord and email support', icon: 'i-simple-icons-discord', value: 'Me', owner: 'human' },
  { label: 'Site growth', icon: 'i-lucide-chart-line', value: 'Factory', owner: 'factory' },
]

defineSlide({
  title: 'What does my day look like now?',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    What does my day look like now?
  </DeckHeading>
  <ul class="sources">
    <li v-for="(source, index) in sources" :key="source.label" class="source deck-panel deck-rise" :data-owner="source.owner" :style="{ '--i': index }">
      <span class="head">
        <UIcon :name="source.icon" class="icon" aria-hidden="true" />
        {{ source.label }}
      </span>
      <span class="amount">
        <b class="deck-fig value">{{ source.value }}</b>
        <span v-if="source.unit" class="unit">{{ source.unit }}</span>
      </span>
    </li>
  </ul>
</template>

<style scoped>
.sources {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-5);
  margin-top: var(--deck-s-6);
}

.source {
  display: grid;
  align-content: space-between;
  gap: var(--deck-s-6);
  min-height: 300px;
  padding: var(--deck-s-6);
}

.head {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: 620;
  line-height: 1.15;
}

.icon {
  flex: 0 0 48px;
  width: 48px;
  height: 48px;
  color: var(--ui-text-toned);
}

.amount {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
}

/* Who carries it now: violet for the factory, amber for me. */
.value {
  color: var(--tone);
  font-size: var(--deck-fs-stat-lg);
  line-height: 1;
}

.unit {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
}
</style>
