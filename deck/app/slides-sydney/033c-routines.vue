<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Automations follow the OpenCode automation spec: deterministic code/scripts run first
 * and return null (0 tokens) when everything is healthy, only invoking an agent prompt
 * when a check fails or new feedback/errors arrive.
 */
const spec = `export default async function (ctx) {
  const report = await runCheckin(ctx)
  if (report.ok)
    return null // 0 tokens

  return {
    prompt: 'Triage failing checks & feedback',
    context: report.failures,
  }
}`

const automations = [
  { name: 'daily-checkin', when: 'Health · feedback' },
  { name: 'ci-watch', when: 'Failed runs' },
  { name: 'sentry-watch', when: 'Prod errors' },
  { name: 'seo-review', when: 'Tuesdays' },
  { name: 'd1-query-review', when: 'Mondays' },
  { name: 'dependency-updates', when: 'Weekly' },
  { name: 'agent-retro', when: 'Mondays', self: true },
]

defineSlide({
  title: 'Automations',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="factory" mono size="meta">
    script first · 0 tokens when green
  </DeckChip>

  <DeckHeading size="md">
    Automations
  </DeckHeading>

  <div class="automations">
    <DeckSnippet :code="spec" lang="ts" path="automations/daily-checkin.ts" :focus="[3, 4, 7]" class="deck-rise" />
    <ul class="skills deck-rise" :style="{ '--i': 0.5 }" aria-label="Automations that run deterministic checks first and prompt only on failure or feedback">
      <li v-for="item in automations" :key="item.name" class="skill" :data-self="item.self || undefined">
        <code>{{ item.name }}</code>
        <span class="when">{{ item.when }}</span>
        <span v-if="item.self" class="self">
          <UIcon name="i-lucide-refresh-cw" aria-hidden="true" />
          Improves the others
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.automations {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: center;
  gap: var(--deck-s-8);
  margin-top: var(--deck-s-5);
}

.skills {
  display: grid;
  gap: var(--deck-s-4);
}

.skill {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: var(--deck-s-5);
  padding-bottom: var(--deck-s-3);
  border-bottom: 1px solid var(--ui-border);
}

.skill code {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
}

.when {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  white-space: nowrap;
}

.skill[data-self] code {
  color: var(--deck-factory);
}

.self {
  display: inline-flex;
  grid-column: 1 / -1;
  align-items: center;
  gap: var(--deck-s-2);
  margin-top: var(--deck-s-1);
  color: var(--deck-factory);
  font-family: var(--font-display);
  font-size: var(--deck-fs-meta);
  font-weight: 620;
}
</style>
