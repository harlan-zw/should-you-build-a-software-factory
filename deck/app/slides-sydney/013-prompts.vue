<script setup lang="ts">
import { defineSlide } from '#imports'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

const number = new Intl.NumberFormat('en-AU')
const { chores } = prompts
const cutoffYear = prompts.factoryCutoff.slice(0, 4)

/** The two tools I typed into. Gemini CLI holds a few more matches; the footnote names them. */
const tools = [
  { key: 'claudeCode', name: 'Claude Code', logo: 'claude.svg' },
  { key: 'codex', name: 'Codex', logo: 'codex.svg' },
] as const

const byTool = (row: (typeof chores.rows)[number], key: string) => (row.byTool as Record<string, number>)[key] ?? 0
const rows = chores.rows.map(row => ({
  ...row,
  human: 'highlight' in row,
  counts: tools.map(tool => byTool(row, tool.key)),
}))
const max = Math.max(...rows.flatMap(row => row.counts))
const geminiCount = chores.rows.reduce((total, row) => total + byTool(row, 'geminiCli'), 0)

defineSlide({
  title: 'Babysitting PRs and CI',
  chapter: 'Out of credits',
  notes: `1:00 → 1:50

Read the rows top to bottom. Every one is a chore the factory later took over. Point at the two logos once. Slow down on the amber row and read the typo as written.

Say
This is what babysitting PRs and CI looked like. I mined my own prompt history from before the factory, in Claude Code and in Codex. These are the chores I kept asking for. Make a PR, using my PR skill: almost five hundred times. Fix the conflicts. CI is failing. Fix lint issues. Fix all comments, mostly CodeRabbit's.

And this one, typo and all: do adverisal review of, then a URL. A hundred and twelve times, most of it in Codex, in under five months.

Surely I can build this myself.

If asked
Each row counts prompts I typed before 15 August 2026 that ask for that chore, once per prompt, whatever the length. Pasted lint and build output is left out, and so are slash commands and sessions another tool started. Codex logs each prompt twice, in a history file and a session log; each counts once. A prompt can match more than one row. Codex history only starts on 26 March 2026, so its column covers under five months. Gemini CLI adds 26 more matches, not shown. I read random samples of each row: about one in eight sampled CI and lint matches is pasted text, the rest are real requests.

Sources
data/prompts/prompt-patterns-2026-12-01.json, scripts/count-chore-prompts.ts and EVIDENCE.md E25.`,
})
</script>

<template>
  <DeckHeading size="md">
    Babysitting PRs and CI
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-5)]">
    <div class="row head deck-fade">
      <span />
      <span v-for="tool in tools" :key="tool.key" class="tool">
        <img :src="`/sources/sydney/${tool.logo}`" alt="" width="40" height="40">
        {{ tool.name }}
      </span>
    </div>
    <ul class="rows">
      <li
        v-for="(row, index) in rows"
        :key="row.chore"
        class="row deck-rise"
        :data-owner="row.human ? 'human' : 'neutral'"
        :style="{ '--i': index }"
      >
        <q class="phrasing">{{ row.phrasing }}</q>
        <span v-for="(tool, column) in tools" :key="tool.key" class="cell">
          <DeckCellBar
            class="deck-grow"
            :style="{ '--i': index }"
            :owner="row.human ? 'human' : 'neutral'"
            :value="row.counts[column]!"
            :max="max"
            :cells="12"
            :label="`${row.chore} in ${tool.name}: ${row.counts[column]} prompts`"
          />
          <b class="deck-fig count">{{ number.format(row.counts[column]!) }}</b>
        </span>
      </li>
    </ul>
    <p class="deck-source deck-rise" :style="{ '--i': rows.length + 1 }">
      Prompts I typed before 15 Aug {{ cutoffYear }} · Codex: from Mar 2026 · Gemini CLI: {{ geminiCount }} more, not shown · pasted output excluded · counts overlap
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
  grid-template-columns: 600px repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: var(--deck-s-7);
  --cell-h: 24px;
  --cell-gap: 5px;
}

.tool {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 620;
}

.tool img {
  object-fit: contain;
}

.cell {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 110px;
  align-items: center;
  gap: var(--deck-s-4);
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
