<script setup lang="ts">
import { defineSlide } from '#imports'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

const number = new Intl.NumberFormat('en-AU')
const { chores } = prompts

/** Failing CI and lint share one intent, so the slide shows them as one row. Largest first. */
const shown = new Set(['nudge the agent', 'make a PR', 'fix CI or lint', 'watch CI', 'push it up', 'adversarial review', 'rebase and fix conflicts', 'check Sentry', 'address review comments', 'run a check-in'])
const rows = chores.rows
  .filter(row => shown.has(row.chore))
  .map(row => ({ ...row, human: 'highlight' in row }))
  .sort((a, b) => b.count - a.count)
const max = Math.max(...rows.map(row => row.count))

defineSlide({
  title: 'Babysitting',
  chapter: 'Why',
  notes: `1:55 → 2:40

Read the top row slowly, then sweep down. Every row is a chore the factory later took over. Slow down on the amber row and read the typo as written.

Say
This is what babysitting looked like: my own prompt history from before the factory, across Claude Code, Codex and Gemini CLI. The top one: "continue". Twelve hundred times, I typed one word to get an agent moving again. Make a PR, almost five hundred. Fix CI and lint, three hundred. Watch CI. Push it up.

And this one, typo and all: do adverisal review of, then a URL. A hundred and twelve times.

Then the rest: conflicts, Sentry, review comments, and my daily check-in, by hand, every morning.

Surely I can build this myself.

If asked
Each row counts prompts I typed before 15 August 2026 that ask for that chore, once per prompt, whatever the length, summed across Claude Code, Codex and Gemini CLI. Pasted lint and build output is left out, and so are slash commands and sessions another tool started. Codex logs each prompt twice, in a history file and a session log; each counts once. A prompt can match more than one row. "continue" counts prompts whose whole line is continue, keep going, go on, carry on, proceed or resume. The check-in row also counts slash commands, because a check-in is a Skill I ran by hand: 52 daily-checkin and 2 sentry-checkin, on 24 days from 17 July to 14 August. Codex history only starts on 26 March 2026. I read random samples of each row: about one in eight sampled CI and lint matches is pasted text; about one in five push and Sentry matches is not a request.

Sources
data/prompts/prompt-patterns-2026-12-01.json, scripts/count-chore-prompts.ts and EVIDENCE.md E25.`,
})
</script>

<template>
  <DeckHeading size="md">
    Babysitting
  </DeckHeading>
  <ul class="rows">
    <li
      v-for="(row, index) in rows"
      :key="row.chore"
      class="row deck-rise"
      :data-owner="row.human ? 'human' : 'neutral'"
      :style="{ '--i': index }"
    >
      <q class="phrasing">{{ row.phrasing }}</q>
      <DeckCellBar
        class="deck-grow"
        :style="{ '--i': index }"
        :owner="row.human ? 'human' : 'neutral'"
        :value="row.count"
        :max="max"
        :cells="24"
        :label="`${row.chore}: ${row.count} prompts`"
      />
      <b class="deck-fig count">{{ number.format(row.count) }}</b>
    </li>
  </ul>
</template>

<style scoped>
/* Sized to its columns and centred, so the block sits in the middle of the slide. */
.rows {
  display: grid;
  gap: var(--deck-s-3);
  width: fit-content;
  margin-inline: auto;
}

.row {
  display: grid;
  grid-template-columns: 560px 760px 150px;
  align-items: center;
  gap: var(--deck-s-6);
  --cell-h: 22px;
  --cell-gap: 5px;
}

/* Typed prompts, as typed: mono, lower case, no fixes. */
.phrasing {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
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
