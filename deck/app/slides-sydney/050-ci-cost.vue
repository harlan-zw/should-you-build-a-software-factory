<script setup lang="ts">
import { defineSlide } from '#imports'

const format = new Intl.NumberFormat('en-AU')
// CI minutes are factory spend, so both runners wear the texture: hosted ░, self-hosted solid.
const jobMinutes = [
  { label: 'GitHub-hosted', value: 16_929, d: 1 },
  { label: 'Self-hosted', value: 31_313, d: undefined },
]
const totalMinutes = jobMinutes.reduce((sum, runner) => sum + runner.value, 0)
/** One row of cells. Each runner gets its share of the cells. */
const cellCount = 20
const runnerCells = jobMinutes.map(runner => ({ ...runner, cells: Math.round(runner.value / totalMinutes * cellCount) }))
const hogwild = { jobMinutes: 110_700, githubHostedEquivalentUsd: 777.11 }
const usd = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' })

defineSlide({
  title: 'The CI bill took off',
  chapter: 'Learnings',
  loop: 'factory',
  notes: `12:25 → 12:50

Proof for learning five. Point to the Hogwild numbers, then the August split.

Say
My GitHub Actions bill jumped. I moved jobs to my own runners: my desktop, then Hogwild. Hogwild logged over a hundred thousand job minutes. At hosted rates, that’s about seven hundred and seventy-seven US dollars.

The biggest cost on my meter wasn't CI, though. It was Review.

If asked
The bill I remember was about US$100. The August chart samples five repositories and both self-hosted machines. August is undercounted. The Hogwild runner ledger covers 2 June to the 20 November snapshot. It recorded 110,700 job minutes. The dashboard rounds each job up before pricing it at US$0.006 per minute. The US$777.11 estimate excludes included minutes, public repo allowances, hardware, and power. At the time of the snapshot, 3 jobs were running and 10 were queued.

Sources
EVIDENCE.md E13.
Hogwild status snapshot supplied on 20 November 2026. Calculation checked against src/runner-insights.ts.`,
})
</script>

<template>
  <DeckHeading size="md">
    The CI bill took off
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-7)]">
    <div class="grid gap-[var(--deck-s-4)]">
      <div class="hero deck-rise">
        <DeckStat size="xl" label="Job minutes on Hogwild" :value="format.format(hogwild.jobMinutes)" />
        <span class="hero-equals" aria-label="equals">=</span>
        <DeckStat size="xl" label="At GitHub-hosted Linux rates" :value="`US${usd.format(hogwild.githubHostedEquivalentUsd)}`" />
      </div>
      <p class="deck-source deck-rise" :style="{ '--i': 1 }">
        Hogwild runner ledger · 2 Jun to 20 Nov 2026 · excludes allowances, hardware and power
      </p>
    </div>
    <div class="detail deck-rise" :style="{ '--i': 2 }">
      <figure class="m-0 grid gap-[var(--deck-s-4)]">
        <figcaption class="deck-label">
          August job minutes, five repos: the move to self-hosted runners
        </figcaption>
        <div class="split" :style="{ '--cols': runnerCells.map(runner => `${runner.cells}fr`).join(' ') }">
          <span v-for="runner in runnerCells" :key="runner.label" class="segment" :style="{ '--cells': runner.cells }" aria-hidden="true">
            <span v-for="cell in runner.cells" :key="cell" class="cell deck-tex deck-rise" :data-d="runner.d" :style="{ '--i': cell * 0.15 + 2 }" />
          </span>
          <DeckStat v-for="runner in runnerCells" :key="runner.label" size="sm" :label="runner.label" :value="format.format(runner.value)" :data-d="runner.d ?? 4" />
        </div>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: flex-end;
  gap: var(--deck-s-7);
}

.hero-equals {
  padding-bottom: var(--deck-s-4);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-stat);
  line-height: 1;
}

.detail {
  display: grid;
  max-width: 1280px;
  gap: var(--deck-s-8);
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

/* Two runners in one row of cells. Each figure sits under its own segment. */
.split {
  display: grid;
  grid-template-columns: var(--cols);
  column-gap: var(--deck-s-2);
  row-gap: var(--deck-s-4);
}

.segment {
  display: grid;
  grid-template-columns: repeat(var(--cells), minmax(0, 1fr));
  gap: var(--deck-s-1);
  height: 36px;
}

.cell {
  display: block;
}

/* The stat label carries the same cell as its segment. */
.split :deep(.deck-eyebrow) {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
  white-space: nowrap;
}

.split [data-d] :deep(.deck-eyebrow)::before {
  flex: none;
  width: 0.75em;
  height: 0.75em;
  background: var(--deck-factory);
  content: '';
}

.split [data-d='1'] :deep(.deck-eyebrow)::before {
  background: repeating-conic-gradient(var(--deck-factory) 0 25%, transparent 0 100%) 0 0 / calc(var(--deck-dot) * 2) calc(var(--deck-dot) * 2);
}
</style>
