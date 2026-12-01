<script setup lang="ts">
import { defineSlide } from '#imports'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

const { calls, factoryCutoff } = prompts
const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const cutoff = date.format(new Date(factoryCutoff))
/** One decimal, as the report gives it, so 70.5 never rounds up to 71. */
const rate = (value: number) => value.toFixed(1).replace(/\.0$/, '')

/** Both rows share one scale, rounded up to whole cells of 4 per 1,000. */
const perCell = 4
const cells = Math.ceil(Math.max(...calls.rows.map(row => row.post)) / perCell)
const codexMerged = calls.rows[0]!

defineSlide({
  title: 'From chores to calls',
  chapter: 'The factory',
  notes: `9:40 → 10:10

Point to the before bars, then the after bars. Finish on the grey line.

Say
Back to my prompt history. I still type about as much as before. What I type has changed. Before the factory, "merged" was about three in every thousand prompts. After, seventy. "merge when ready" went from two to thirty-three. The chores didn't go away. CI fixes, conflicts and review requests held level or rose. What grew is the calls: telling it what can ship.

If asked
Rates are per 1,000 prompts I typed, before and after 15 August 2026, across all sources. The source mix changes at the cutoff, so check the Codex-only rates: "merged" went from 11 to 76 per 1,000 there. No source has data from 15 October to 16 November. "do adverisal review" fell to zero in late November, but that comes after the gap and on different tools, so it is suggestive only.

Sources
data/prompts/prompt-patterns-2026-12-01.json and EVIDENCE.md E25.`,
})
</script>

<template>
  <DeckHeading size="md">
    From chores to calls
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-7)]">
    <ul class="calls">
      <li v-for="(row, index) in calls.rows" :key="row.phrasing" class="call deck-rise" data-owner="human" :style="{ '--i': index }">
        <q class="phrasing">{{ row.phrasing }}</q>
        <span class="when deck-label">Before</span>
        <DeckCellBar class="before" owner="human" :value="row.pre" :max="cells * perCell" :cells :label="`${row.phrasing}, before: ${row.pre} per 1,000`" />
        <b class="value deck-fig before-value">{{ rate(row.pre) }}</b>
        <span class="when deck-label">After</span>
        <DeckCellBar class="deck-grow" owner="human" :value="row.post" :max="cells * perCell" :cells :label="`${row.phrasing}, after: ${row.post} per 1,000`" :style="{ '--i': index + 1 }" />
        <b class="value deck-fig">{{ rate(row.post) }}</b>
      </li>
    </ul>
    <p class="level deck-rise" :style="{ '--i': 3 }">
      <DeckOwnerMark owner="neutral" :size="28" />
      CI fixes, conflicts, review requests: level or up.
    </p>
    <p class="deck-source deck-rise" :style="{ '--i': 4 }">
      Per 1,000 prompts I typed, before and after {{ cutoff }} · all sources · Codex only: "merged" {{ Math.round(codexMerged.codexPre) }} to {{ Math.round(codexMerged.codexPost) }} · no data 15 Oct to 16 Nov
    </p>
  </div>
</template>

<style scoped>
.calls {
  display: grid;
  gap: var(--deck-s-7);
}

.call {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr) 120px;
  align-items: center;
  gap: var(--deck-s-3) var(--deck-s-5);
  --cell-h: 36px;
  --cell-gap: 6px;
}

.phrasing {
  grid-column: 1 / -1;
  color: var(--tone);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-card);
  line-height: 1.2;
}

.phrasing::before,
.phrasing::after {
  color: var(--ui-text-dimmed);
}

.when {
  font-size: var(--deck-fs-small);
}

.value {
  font-size: var(--deck-fs-card);
  text-align: right;
}

.value:not(.before-value) {
  color: var(--tone);
}

/* Before the factory: the same amber, half strength, so the after row reads first. */
.before {
  opacity: 0.55;
}

.level {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
}
</style>
