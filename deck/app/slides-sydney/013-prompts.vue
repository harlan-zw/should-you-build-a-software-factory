<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

const click = useDeckClickCount()
const spotlight = new Set(['nudge the agent', 'call it ugly', 'adversarial review'])
const number = new Intl.NumberFormat('en-AU')
const byChore = new Map(prompts.chores.rows.map(row => [row.chore, row]))

/** Shorter phrasings so each fits its card. Still as typed, typo included; only the tail is cut. */
const short: Record<string, string> = {
  'make a PR': 'make a pr',
  'adversarial review': 'do adverisal review',
  'check Sentry': 'check sentry',
  'design pass': 'frontend-design',
  'call it ugly': 'ugly clean it up',
}

/**
 * The chores I kept typing before the factory, grouped by what they babysat.
 * Failing CI and lint share one intent, so they show as one row. Groups and rows run largest first.
 */
const groups = [
  { title: 'Steering', icon: 'i-lucide-messages-square', chores: ['nudge the agent', 'ask what next', 'close it off'] },
  { title: 'Shipping PRs', icon: 'i-lucide-git-pull-request', chores: ['make a PR', 'push it up', 'rebase and fix conflicts'] },
  { title: 'Keeping CI green', icon: 'i-lucide-circle-x', chores: ['fix CI or lint', 'watch CI'] },
  { title: 'Design', icon: 'i-lucide-palette', chores: ['design pass', 'design review', 'call it ugly'] },
  { title: 'Copy', icon: 'i-lucide-pen-line', chores: ['humanize copy', 'no em dashes'] },
  { title: 'Review', icon: 'i-lucide-scan-search', chores: ['adversarial review', 'address review comments'] },
  { title: 'Production', icon: 'i-lucide-activity', chores: ['check Sentry', 'run a check-in'] },
].map((group) => {
  const rows = group.chores
    .map(name => byChore.get(name)!)
    .map(row => ({ chore: row.chore, phrasing: short[row.chore] ?? row.phrasing, count: row.count, human: 'highlight' in row }))
    .sort((a, b) => b.count - a.count)
  return { ...group, rows, total: rows.reduce((sum, row) => sum + row.count, 0) }
}).sort((a, b) => b.total - a.total)

/** Every bar shares one scale, so a short bar in one group means the same as in another. */
const max = Math.max(...groups.flatMap(group => group.rows.map(row => row.count)))

defineSlide({
  title: 'Babysitting boring work',
  chapter: 'Why',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    Babysitting boring work
  </DeckHeading>
  <ul class="groups" :data-spotlight="click >= 1 || undefined">
    <li v-for="(group, index) in groups" :key="group.title" class="group deck-rise" :style="{ '--i': index }">
      <h3 class="head">
        <UIcon :name="group.icon" class="icon" aria-hidden="true" />
        {{ group.title }}
      </h3>
      <ul class="rows deck-panel">
        <li
          v-for="row in group.rows"
          :key="row.chore"
          class="row"
          :data-owner="row.human ? 'human' : 'neutral'"
          :data-focus="spotlight.has(row.chore) || undefined"
        >
          <q class="phrasing">{{ row.phrasing }}</q>
          <b class="deck-fig count">{{ number.format(row.count) }}</b>
          <DeckCellBar
            class="bar"
            :owner="row.human ? 'human' : 'neutral'"
            :value="row.count"
            :max="max"
            :cells="16"
            :label="`${row.chore}: ${row.count} prompts`"
          />
        </li>
      </ul>
    </li>
  </ul>
</template>

<style scoped>
.groups {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-6) var(--deck-s-5);
  margin-top: var(--deck-s-4);
}

.group {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: var(--deck-s-3);
}

/* The group's name sits above its card, so the card holds only what I typed. */
.head {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: 620;
}

.icon {
  flex: 0 0 36px;
  width: 36px;
  height: 36px;
  color: var(--ui-text-toned);
}

.rows {
  display: grid;
  align-content: start;
  gap: var(--deck-s-4);
  padding: var(--deck-s-5);
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  row-gap: var(--deck-s-2);
  column-gap: var(--deck-s-3);
  --cell-h: 10px;
  --cell-gap: 3px;
}

.bar {
  grid-column: 1 / -1;
}

/* Typed prompts, as typed: mono, lower case, no fixes. */
.phrasing {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 24px;
  line-height: 1.2;
}

.phrasing::before,
.phrasing::after {
  color: var(--ui-text-dimmed);
}

.count {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  line-height: 1;
}

/* The prompt that made me build it. */
.row[data-owner='human'] .phrasing,
.row[data-owner='human'] .count {
  color: var(--tone);
}

.row {
  transition: opacity 0.25s var(--deck-ease);
}

.groups[data-spotlight] .row:not([data-focus]) {
  opacity: 0.2;
}
</style>
