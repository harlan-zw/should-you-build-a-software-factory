<script setup lang="ts">
import { defineSlide } from '#imports'

/** Everything that asks for my attention in a day. The first two are the rows of the next chart. */
const sources = [
  { label: 'GitHub issues', icon: 'i-lucide-circle-dot' },
  { label: 'GitHub PRs', icon: 'i-lucide-git-pull-request' },
  { label: 'CI failures', icon: 'i-lucide-circle-x' },
  { label: 'Sentry bugs', icon: 'i-simple-icons-sentry' },
  { label: 'Discord and email support', icon: 'i-simple-icons-discord' },
  { label: 'Site analytics', icon: 'i-lucide-chart-line' },
]

defineSlide({
  title: 'What does my day look like?',
  chapter: 'Why',
  notes: `1:30 → 1:45

Let the tiles land, then walk them quickly. Don't explain each one; the point is how many there are.

Say
So what does my day look like? GitHub issues. Pull requests. CI failures. Sentry bugs. Support on Discord and email. Checking my sites' analytics. Every one of these wants my attention. Let's look at the first two.`,
})
</script>

<template>
  <DeckHeading size="md">
    What does my day look like?
  </DeckHeading>
  <ul class="sources">
    <li v-for="(source, index) in sources" :key="source.label" class="source deck-panel deck-rise" :style="{ '--i': index }">
      <UIcon :name="source.icon" class="icon" aria-hidden="true" />
      <span>{{ source.label }}</span>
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
  align-content: start;
  gap: var(--deck-s-5);
  padding: var(--deck-s-6);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.icon {
  width: 72px;
  height: 72px;
  color: var(--ui-text-toned);
}
</style>
