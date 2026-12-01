<script setup lang="ts">
import { defineSlide } from '#imports'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

const number = new Intl.NumberFormat('en-AU')
const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const { kept, handover, totals } = prompts
const max = Math.max(...kept.rows.map(row => row.shortCount))
const handoverWindow = `${new Date(handover.from).getUTCDate()} to ${date.format(new Date(handover.to))}`
const cutoffYear = totals.preFactory.to.slice(0, 4)

defineSlide({
  title: 'The prompts I kept typing',
  chapter: 'Out of credits',
  notes: `1:10 → 2:00

Read the rows top to bottom. Slow down on the last one and read the typo as written.

Say
I mined my own prompt history. Fifty-three thousand prompts before the factory. These are the short ones I typed over and over. whats next: five hundred times. fix all. use my pr skill. fix lint issues. did we over engineer this?

And this one, typo and all: do adverisal review of, then a URL. Sixty-eight times in the first two weeks of August.

Surely I can build this myself.

If asked
The grey rows count prompts of eight words or fewer before 15 August 2026 that match each pattern. A prompt can match more than one pattern, so the counts overlap. The amber row counts every matching prompt of any length, 1 to 14 August only. About 84% of the pre-factory prompts come from my Claude CLI history. There are gaps: no data for November 2025. Acknowledgements, slash commands and automated sessions are left out.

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
      <li v-for="(row, index) in kept.rows" :key="row.phrasing" class="row deck-rise" :style="{ '--i': index }">
        <q class="phrasing">{{ row.phrasing }}</q>
        <DeckCellBar class="deck-grow" :style="{ '--i': index }" owner="neutral" :value="row.shortCount" :max="max" :cells="24" :label="`${row.phrasing}: ${row.shortCount} short prompts`" />
        <b class="deck-fig count">{{ number.format(row.shortCount) }}</b>
      </li>
      <li class="row handover deck-rise" data-owner="human" :style="{ '--i': kept.rows.length + 1 }">
        <q class="phrasing">{{ handover.phrasing }}</q>
        <span class="deck-label">{{ handoverWindow }}, prompts of any length</span>
        <b class="deck-fig count">{{ handover.count }}</b>
      </li>
    </ul>
    <p class="deck-source deck-rise" :style="{ '--i': kept.rows.length + 2 }">
      Grey: prompts of 8 words or fewer · {{ number.format(totals.preFactory.instructions) }} prompts I typed before 15 Aug {{ cutoffYear }} · {{ totals.preFactoryClaudeCliHistoryPercent }}% Claude CLI history · counts overlap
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

/* The prompt that made me build it. Its own unit and window, so it gets no bar. */
.handover {
  margin-top: var(--deck-s-4);
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

.handover .phrasing,
.handover .count {
  color: var(--tone);
}
</style>
