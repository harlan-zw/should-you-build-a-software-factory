<script setup lang="ts">
import { defineSlide } from '#imports'
import prs from '../../../data/github/harlan-prs-2026-11.json'

const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const day = (iso: string) => date.format(new Date(iso))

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
  title: 'Do we need to review every PR?',
  chapter: 'What next?',
})
</script>

<template>
  <DeckHeading size="md">
    Do we need to review every PR?
  </DeckHeading>
  <div class="off">
    <div class="stat-pair">
      <DeckStat
        v-for="(side, index) in sides"
        :key="side.label"
        class="median deck-rise"
        :data-owner="side.owner"
        size="xl"
        :label="side.label"
        :value="side.window.p50Minutes!"
        unit="min"
        :owner="side.owner"
        :style="{ '--i': index }"
      />
    </div>

    <figure class="chart-wrap deck-rise" :style="{ '--i': 2 }">
      <DeckCellHistogram
        class="daily"
        owner="neutral"
        :values="shown.map(entry => entry.merged)"
        :per="perCell"
        axis
        :ticks
        :marker="{ index: offAt, label: 'Review off' }"
        :label="`Merged PRs per day. Review off from ${day(off.from)}.`"
      />
    </figure>
  </div>
</template>

<style scoped>
.off {
  display: grid;
  grid-template-columns: minmax(420px, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-8);
  width: 100%;
}

.stat-pair {
  display: grid;
  gap: var(--deck-s-6);
}

.median + .median {
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

.median[data-owner='human'] :deep(.deck-fig),
.median[data-owner='human'] :deep(.deck-eyebrow) {
  color: var(--tone);
}

.median[data-owner='neutral'] :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

.chart-wrap {
  margin: 0;
  padding: var(--deck-s-6) 0 0 var(--deck-s-8);
  border-left: 1px solid var(--ui-border);
}

.daily {
  --cell: 44px;
  --gap-x: var(--deck-s-3);
  --gap-y: 4px;
}
</style>
