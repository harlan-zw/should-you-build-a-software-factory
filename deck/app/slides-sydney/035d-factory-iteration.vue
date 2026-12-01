<script setup lang="ts">
import { defineSlide } from '#imports'
import factory from '../../../data/factory/agent-2026-11-30.json'
import iteration from '../../../data/factory/factory-prs-2026-12-01.json'

const number = new Intl.NumberFormat('en-AU')
const day = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })

/** PRs I merged into the factory are mine (amber). What the factory merged is its own work. */
const stats = [
  { value: number.format(iteration.merged), label: 'PRs into the factory', owner: 'human' },
  { value: number.format(iteration.fixes), label: 'of them fixes', owner: 'human' },
  { value: number.format(factory.pullRequests.merged), label: 'merges out of it', owner: 'factory' },
]

const weekly = iteration.weeks.map(week => week.merged)
const ticks = [0, 7, 11, iteration.weeks.length - 1].map(index => ({ index, label: day.format(new Date(iteration.weeks[index]!.from)) }))

defineSlide({
  title: '570 PRs in, 547 out',
  chapter: 'So what',
  notes: `9:45 → 10:25

Point at 570, then 547. Then the bars: every week, I was fixing the factory.

Say
To get 547 merges out of the factory, I merged 570 PRs into it. 381 of those were fixes. Every week, something in the factory broke, and I was the one fixing it. That's why those chores never went away: I was still babysitting, just a different thing. It took a lot of iteration. Probably too much.

If asked
These are squash merges that touched the factory's package in harlan-agent-kit, from 15 August to 30 November 2026. Fixes are the PRs whose title starts with fix. I drove most of them with agents. The factory wrote 19 of the commits itself. The 547 is the factory's confirmed merges over the same months.

Sources
data/factory/factory-prs-2026-12-01.json, from scripts/count-factory-prs.ts at harlan-agent-kit 5326a594, and EVIDENCE.md E31.`,
})
</script>

<template>
  <DeckHeading size="md">
    570 PRs in, 547 out
  </DeckHeading>
  <div class="iteration">
    <div class="stats deck-rise">
      <p v-for="stat in stats" :key="stat.label" class="stat" :data-owner="stat.owner">
        <b class="deck-fig">{{ stat.value }}</b>
        <span>{{ stat.label }}</span>
      </p>
    </div>
    <DeckCellHistogram
      class="weekly deck-rise"
      :style="{ '--i': 1 }"
      owner="human"
      :values="weekly"
      :per="5"
      axis
      :ticks
      :label="`PRs merged into the factory per week, ${ticks[0]!.label} to ${ticks.at(-1)!.label}: ${iteration.merged} in total, ${iteration.fixes} of them fixes.`"
    />
  </div>
</template>

<style scoped>
.iteration {
  display: grid;
  grid-template-columns: 520px minmax(0, 1fr);
  align-items: end;
  gap: var(--deck-s-8);
}

.stats {
  display: grid;
  gap: var(--deck-s-6);
}

.stat {
  display: grid;
  gap: var(--deck-s-1);
}

.stat b {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat-lg);
  line-height: 1;
}

.stat[data-owner='human'] b {
  color: var(--tone);
}

.stat span {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
}

.weekly {
  --cell: 34px;
  --gap-x: 12px;
  --gap-y: 6px;
}
</style>
