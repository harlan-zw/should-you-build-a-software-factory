<script setup lang="ts">
import { defineSlide } from '#imports'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

const number = new Intl.NumberFormat('en-AU')
const { chores, totals } = prompts
const max = Math.max(...chores.rows.map(row => row.count))
const cutoffYear = totals.preFactory.to.slice(0, 4)

defineSlide({
  title: 'The prompts I kept typing',
  chapter: 'Out of credits',
  notes: `1:10 → 2:00

Read the rows top to bottom. Every one is a chore the factory later took over. Slow down on the amber row and read the typo as written.

Say
I mined my own prompt history from before the factory. Fifty-three thousand prompts. These are the chores I kept asking for. Make a PR, using my PR skill: five hundred and seventy-four times. Fix the conflicts. CI is failing. Fix lint issues. Fix all comments, mostly CodeRabbit's.

And this one, typo and all: do adverisal review of, then a URL. Three hundred and forty-seven times.

Surely I can build this myself.

If asked
Each row counts prompts of any length before 15 August 2026 that ask for that chore. Pasted lint and build output is left out, and a prompt can match more than one row. I checked random samples of each row by hand. About 84% of the pre-factory prompts come from my Claude CLI history, and there are gaps: no data for August or November 2025. Acknowledgements, slash commands and automated sessions are left out.

Sources
data/prompts/prompt-patterns-2026-12-01.json and EVIDENCE.md E25.`,
})
</script>

<template>
  <DeckHeading size="md">
    The prompts I kept typing
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-6)]">
    <ul class="rows">
      <li
        v-for="(row, index) in chores.rows"
        :key="row.chore"
        class="row deck-rise"
        :data-owner="'highlight' in row ? 'human' : 'neutral'"
        :style="{ '--i': index }"
      >
        <q class="phrasing">{{ row.phrasing }}</q>
        <DeckCellBar
          class="deck-grow"
          :style="{ '--i': index }"
          :owner="'highlight' in row ? 'human' : 'neutral'"
          :value="row.count"
          :max="max"
          :cells="24"
          :label="`${row.chore}: ${row.count} prompts`"
        />
        <b class="deck-fig count">{{ number.format(row.count) }}</b>
      </li>
    </ul>
    <p class="deck-source deck-rise" :style="{ '--i': chores.rows.length + 1 }">
      Prompts asking for each chore, any length, before 15 Aug {{ cutoffYear }} · {{ number.format(totals.preFactory.instructions) }} prompts in all · {{ totals.preFactoryClaudeCliHistoryPercent }}% Claude CLI history · pasted output excluded · counts overlap
    </p>
  </div>
</template>

<style scoped>
.rows {
  display: grid;
  gap: var(--deck-s-4);
}

.row {
  display: grid;
  grid-template-columns: 680px minmax(0, 1fr) 140px;
  align-items: center;
  gap: var(--deck-s-5);
  --cell-h: 24px;
  --cell-gap: 5px;
}

/* Typed prompts, as typed: mono, lower case, no fixes. */
.phrasing {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
  line-height: 1.2;
  white-space: nowrap;
}

.phrasing::before,
.phrasing::after {
  color: var(--ui-text-dimmed);
}

.count {
  font-size: var(--deck-fs-card);
  text-align: right;
}

/* The prompt that made me build it. */
.row[data-owner='human'] .phrasing,
.row[data-owner='human'] .count {
  color: var(--tone);
}
</style>
