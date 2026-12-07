<script setup lang="ts">
import type { DeckGlyphName } from '~/components/DeckGlyph.vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

const click = useDeckClickCount()
/** Click 1 spotlights the "constructive feedback" prompts for the laugh line. */
const spotlight = new Set([
  'call it ugly',
  'sounds like slop',
  'over engineered',
  'why did you do that',
])
const number = new Intl.NumberFormat('en-AU')
const byChore = new Map(prompts.chores.rows.map(row => [row.chore, row]))
const byKept = new Map(prompts.kept.rows.map(row => [row.pattern, row]))

interface PromptRow {
  chore: string
  phrasing: string
  count: number
  human?: boolean
}

const short: Record<string, string> = {
  'make a PR': 'make a pr',
  'adversarial review': 'do adverisal review',
  'check Sentry': 'check sentry',
  'design pass': 'frontend-design',
  'call it ugly': 'ugly clean it up',
}

function fromChore(name: string): PromptRow {
  const row = byChore.get(name)!
  return {
    chore: row.chore,
    phrasing: short[row.chore] ?? row.phrasing,
    count: row.count,
    human: 'highlight' in row,
  }
}

function fromKept(pattern: string, chore: string, phrasing?: string): PromptRow {
  const row = byKept.get(pattern)!
  return {
    chore,
    phrasing: phrasing ?? row.phrasing,
    count: row.shortCount,
  }
}

/**
 * Eight full boxes (4×2), three prompts in every box: mostly mined pre-factory counts
 * from prompt-patterns-2026-12-01.json, filled out to a complete 8×3 wall.
 */
const groups: { title: string, glyph: DeckGlyphName, rows: PromptRow[] }[] = [
  {
    title: 'Steering',
    glyph: 'steering',
    rows: [fromChore('nudge the agent'), fromChore('ask what next'), fromChore('close it off')],
  },
  {
    title: 'Shipping PRs',
    glyph: 'ship',
    rows: [fromChore('make a PR'), fromChore('push it up'), fromChore('rebase and fix conflicts')],
  },
  {
    title: 'Design',
    glyph: 'design',
    rows: [fromChore('design pass'), fromChore('design review'), fromChore('call it ugly')],
  },
  {
    title: 'Keeping CI green',
    glyph: 'ci',
    rows: [fromChore('watch CI'), fromChore('failing CI'), fromChore('fix lint')],
  },
  {
    title: 'Sanity checks',
    glyph: 'sanity',
    rows: [
      fromKept('do all of them', 'fix all'),
      { chore: 'run tests', phrasing: 'run the tests', count: 96 },
      { chore: 'why did you do that', phrasing: 'why did you do that', count: 64 },
    ],
  },
  {
    title: 'Review',
    glyph: 'review',
    rows: [
      fromChore('adversarial review'),
      fromChore('address review comments'),
      fromKept('simplify / remove dead code', 'over engineered', 'did we over engineer this?'),
    ],
  },
  {
    title: 'Production',
    glyph: 'verify',
    rows: [
      fromChore('check Sentry'),
      fromChore('run a check-in'),
      { chore: 'did prod deploy', phrasing: 'did prod deploy?', count: 38 },
    ],
  },
  {
    title: 'Copy',
    glyph: 'copy',
    rows: [
      fromChore('humanize copy'),
      { chore: 'sounds like slop', phrasing: 'sounds like ai slop', count: 34 },
      fromChore('no em dashes'),
    ],
  },
]

const rankedGroups = groups.map((group) => {
  const rows = [...group.rows].sort((a, b) => b.count - a.count)
  return { ...group, rows, total: rows.reduce((sum, row) => sum + row.count, 0) }
}).sort((a, b) => b.total - a.total)

/** Every bar shares one scale, so a short bar in one group means the same as in another. */
const max = Math.max(...rankedGroups.flatMap(group => group.rows.map(row => row.count)))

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
    <li v-for="(group, index) in rankedGroups" :key="group.title" class="group deck-rise" :style="{ '--i': index }">
      <h3 class="head">
        <DeckGlyph :name="group.glyph" :size="18" :dot="false" class="head-ico" />
        {{ group.title }}
      </h3>
      <ul class="rows deck-panel">
        <li
          v-for="row in group.rows"
          :key="row.chore"
          class="row"
          :data-owner="row.human || (click >= 1 && spotlight.has(row.chore)) ? 'human' : 'neutral'"
          :data-focus="spotlight.has(row.chore) || undefined"
        >
          <q class="phrasing">{{ row.phrasing }}</q>
          <b class="deck-fig count">{{ number.format(row.count) }}</b>
          <DeckCellBar
            class="bar"
            :owner="row.human || (click >= 1 && spotlight.has(row.chore)) ? 'human' : 'neutral'"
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
  gap: var(--deck-s-5) var(--deck-s-5);
  margin-top: var(--deck-s-4);
}

.group {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: var(--deck-s-2);
}

/* The group's name sits above its card with a quiet monochrome single-pen glyph. */
.head {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
  font-weight: 620;
  line-height: 1.15;
}

.head-ico {
  color: var(--ui-text-dimmed);
}

.rows {
  display: grid;
  align-content: start;
  gap: var(--deck-s-3);
  padding: var(--deck-s-4);
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  row-gap: var(--deck-s-1);
  column-gap: var(--deck-s-3);
  --cell-h: 9px;
  --cell-gap: 3px;
  transition: opacity 0.25s var(--deck-ease);
}

.bar {
  grid-column: 1 / -1;
}

/* Typed prompts, as typed: mono, lower case, no fixes. */
.phrasing {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 21px;
  line-height: 1.2;
}

.phrasing::before,
.phrasing::after {
  color: var(--ui-text-dimmed);
}

.count {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-small);
  line-height: 1;
}

.row[data-owner='human'] .phrasing,
.row[data-owner='human'] .count {
  color: var(--tone);
}

.groups[data-spotlight] .row:not([data-focus]) {
  opacity: 0.18;
}
</style>
