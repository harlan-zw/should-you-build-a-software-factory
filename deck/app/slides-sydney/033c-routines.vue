<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * pulld Codemode Automations (automations.yml@v0): deterministic scripts run first
 * and return null (0 tokens) when everything is healthy, only invoking an agent prompt
 * when a check fails or new feedback/errors arrive.
 */
const spec = `export default async function (ctx) {
  const runs = await ctx.gh.json([
    'run', 'list', '--status', 'failure',
  ])
  if (runs.length === 0)
    return ctx.stateIssue
      ? { closeStateIssue: true }
      : null // 0 tokens
  return { prompt: 'Diagnose failing CI', context: { runs } }
}`

const automations = [
  { name: 'ci-watch.ts', when: 'pulld · failed runs' },
  { name: 'dependency-updates', when: 'pulld · weekly' },
  { name: 'stale-prs', when: 'pulld · weekly' },
  { name: 'daily-checkin', when: 'fleet · health' },
  { name: 'sentry-checkin', when: 'fleet · prod errors' },
  { name: 'seo-review', when: 'fleet · Tuesdays' },
  { name: 'd1-query-review', when: 'fleet · Mondays' },
  { name: 'agent-retro', when: 'fleet · Mondays', self: true },
]

defineSlide({
  title: 'Automations',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="factory" mono size="meta">
    automations.yml@v0 · 0 tokens when green
  </DeckChip>

  <DeckHeading size="md">
    Automations
  </DeckHeading>

  <div class="automations">
    <DeckSnippet :code="spec" lang="ts" path="examples/automations/ci-watch.ts" :focus="[5, 6, 7, 8]" class="deck-rise code-pane" />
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
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: var(--deck-s-7);
  margin-top: var(--deck-s-5);
}

.code-pane {
  --snippet-fs: var(--deck-fs-meta);
}

.skills {
  display: grid;
  gap: var(--deck-s-3);
}

.skill {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: var(--deck-s-4);
  padding-bottom: var(--deck-s-2);
  border-bottom: 1px solid var(--ui-border);
}

.skill code {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.when {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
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
  font-size: var(--deck-fs-caption);
  font-weight: 620;
}
</style>
