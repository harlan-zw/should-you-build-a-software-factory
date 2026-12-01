<script setup lang="ts">
import { defineSlide } from '#imports'
import prs from '../../../data/github/harlan-prs-2026-11.json'

const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const day = (iso: string) => date.format(new Date(iso))
const range = (from: string, to: string) => `${day(from).split(' ')[0]} to ${day(to)}`
/** Tenths of an hour, rounded down: 339 min reads 5.6 h, as in EVIDENCE.md E26. */
const hours = (minutes: number) => `${Math.floor(minutes / 6) / 10} h`

const on = prs.windows.find(window => window.id === 'reviewOn')!
const off = prs.windows.find(window => window.id === 'reviewOff')!

/** 17 to 28 Nov only: the days after Review came back on are a different question. */
const shown = prs.days.filter(entry => entry.date >= on.from && entry.date <= off.to)
const perCell = 10
const offAt = shown.findIndex(entry => entry.date === off.from)
const ticks = [0, offAt].map(index => ({ index, label: day(shown[index]!.date) }))

const sides = [
  { window: on, owner: 'neutral', label: 'Review on' },
  { window: off, owner: 'human', label: 'Review off' },
] as const

defineSlide({
  title: 'I turned Review off.',
  chapter: 'Learnings',
  notes: `13:50 → 14:40

Still learning six. This explains the move on the room's triangle. Read the two medians. Then point to the columns after the amber line.

Say
Remember the ledger: most of my money goes on checking work, and that check is where my speed goes. That's why I moved on the triangle. I turned Review off for three days, 26 to 28 November. The factory sat idle those days, so this is my own PRs, the ones I drive with agents myself.

With Review on, the median PR waited thirty-eight minutes from open to merge. With Review off, fourteen minutes. The slow tail got shorter too, from nine and a half hours to under six.

Has anything broken? Not yet. But I didn't measure escaped bugs, and three days is not proof.

Last learning.

If asked
My own merged PRs, author harlan-zw, public repositories only, from GitHub search, bucketed by UTC merge date. 491 PRs from 17 to 25 November, 174 from 26 to 28 November. p90 9.6 hours before, 5.6 hours after. The factory opened and merged no PRs from 26 to 28 November, so its numbers do not move here. About 55 a day before, 58 a day after. Do not compare these with the factory PR times on the ledger ("The trade I made"): a different set of PRs.

Sources
data/github/harlan-prs-2026-11.json, scripts/refresh-harlan-prs.ts and EVIDENCE.md E26.`,
})
</script>

<template>
  <DeckHeading size="md">
    I turned Review off.
  </DeckHeading>
  <div class="off">
    <div class="medians">
      <DeckStat
        v-for="(side, index) in sides"
        :key="side.label"
        class="median deck-rise"
        :data-owner="side.owner"
        size="xl"
        :value="side.window.p50Minutes!"
        unit="min"
        :owner="side.owner"
        :style="{ '--i': index }"
      >
        <b>{{ side.label }}</b> · {{ range(side.window.from, side.window.to) }} · median open to merge · {{ Math.round(side.window.perDay) }} a day · p90 {{ hours(side.window.p90Minutes!) }}
      </DeckStat>
      <p class="yet deck-rise" :style="{ '--i': 2 }">
        <span class="deck-label">Anything broken?</span>
        Not yet.
      </p>
    </div>
    <figure class="m-0 grid gap-[var(--deck-s-3)] deck-rise" :style="{ '--i': 2 }">
      <figcaption class="deck-label">
        My merged PRs per day
      </figcaption>
      <DeckCellHistogram
        class="daily"
        owner="neutral"
        :values="shown.map(entry => entry.merged)"
        :per="perCell"
        axis
        :ticks
        :marker="{ index: offAt, label: 'Review off' }"
        :label="`My merged PRs per day, ${range(on.from, off.to)}. Review off from ${day(off.from)}.`"
      />
      <span class="deck-axis">1 cell = {{ perCell }} PRs</span>
    </figure>
  </div>
  <p class="deck-source deck-rise mt-[var(--deck-s-6)]" :style="{ '--i': 3 }">
    My own PRs, public repos, GitHub search · Review off {{ range(off.from, off.to) }} · factory idle those days · escaped bugs not measured
  </p>
</template>

<style scoped>
.off {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: var(--deck-s-8);
}

.medians {
  display: grid;
  gap: var(--deck-s-6);
}

.median :deep(.deck-label) {
  max-width: 34em;
}

.median :deep(.deck-label b) {
  color: var(--ui-text-highlighted);
}

.median[data-owner='human'] :deep(.deck-fig),
.median[data-owner='human'] :deep(.deck-label b) {
  color: var(--tone);
}

.median[data-owner='neutral'] :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

.yet {
  display: grid;
  gap: var(--deck-s-1);
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
}

.daily {
  --cell: 40px;
  --gap-x: var(--deck-s-2);
  --gap-y: 4px;
}
</style>
