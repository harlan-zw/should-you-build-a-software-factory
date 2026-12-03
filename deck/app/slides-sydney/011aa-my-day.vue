<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Everything that asks for my attention, as a rough daily average.
 * PRs are measured: September to November 2026, other people's PRs to my repositories plus the
 * Nuxt core PRs I look at (data/github/pr-flow-2026-11.json). Issues are rounded up from the
 * measured ~3 a day (my repositories plus Nuxt core). Sites counts the public sites in ~/sites.
 * CI, Sentry and support are my own estimates, not measured.
 */
const sources = [
  { label: 'GitHub issues', icon: 'i-lucide-circle-dot', value: '~5', unit: 'a day' },
  { label: 'GitHub PRs', icon: 'i-lucide-git-pull-request', value: '~3', unit: 'a day' },
  { label: 'CI failures', icon: 'i-lucide-circle-x', value: '~8', unit: 'a day' },
  { label: 'Sentry bugs', icon: 'i-simple-icons-sentry', value: '~5', unit: 'a day' },
  { label: 'Discord and email support', icon: 'i-simple-icons-discord', value: '~10', unit: 'a day' },
  { label: 'Site growth', icon: 'i-lucide-chart-line', value: '11', unit: 'sites' },
]

defineSlide({
  title: 'What does my day look like?',
  chapter: 'Why',
})
</script>

<template>
  <DeckHeading size="md">
    What does my day look like?
  </DeckHeading>
  <ul class="sources">
    <li v-for="(source, index) in sources" :key="source.label" class="source deck-panel deck-rise" :style="{ '--i': index }">
      <span class="head">
        <UIcon :name="source.icon" class="icon" aria-hidden="true" />
        {{ source.label }}
      </span>
      <span class="amount">
        <b class="deck-fig value">{{ source.value }}</b>
        <span class="unit">{{ source.unit }}</span>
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

.value {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat-lg);
  line-height: 1;
}

.unit {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
}
</style>
