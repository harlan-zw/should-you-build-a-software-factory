<script setup lang="ts">
import { defineSlide } from '#imports'
import speed from '../../../data/factory/speed-2026-11-23.json'

const { groups } = speed

function duration(minutes: number) {
  if (minutes < 120)
    return `${minutes} min`
  if (minutes < 48 * 60)
    return `${Math.round(minutes / 60 * 10) / 10} h`
  return `${Math.round(minutes / 60 / 24)} days`
}

const rows = [
  { key: 'autoMerged', label: 'Merged by the factory', detail: 'auto-merge label, low-judgement changes', owner: 'factory' },
  { key: 'humanOne', label: 'Merged by me, one commit', detail: 'no Repair round', owner: 'human' },
  { key: 'humanRepaired', label: 'Merged by me, 2+ commits', detail: 'Repair or rework rounds', owner: 'human' },
] as const

// Log scale: 7 minutes and 25 hours both need to read on one axis.
const longest = Math.max(...rows.map(row => groups[row.key].p50Minutes))
const bars = rows.map((row) => {
  const group = groups[row.key]
  return {
    ...row,
    count: group.count,
    p50: duration(group.p50Minutes),
    p90: duration(group.p90Minutes),
    width: Math.max(4, Math.log10(group.p50Minutes + 1) / Math.log10(longest + 1) * 100),
  }
})

defineSlide({
  title: 'Every PR waits on me',
  chapter: 'Moving the money',
  notes: `14:05 → 14:45

Point to the top bar, then the bottom one. Finish on "speed is a budget".

Say
Money isn't the only thing the gate spends. When the factory merges its own low-risk PRs, the median is seven minutes. When I merge, it's about eight hours. Add Repair rounds and it's a day. Speed is a budget too, and my attention is the slowest step in the factory.

If asked
Public repositories only: 350 factory PRs merged from 15 August to 23 November, release PRs excluded. Wall clock from open to merge, nights included. Auto-merged PRs are smaller on purpose, so the top bar is not a fair race. Extra commits stand in for Repair rounds; bigger changes need more rounds, so this doesn't isolate Review.

Sources
data/factory/speed-2026-11-23.json and EVIDENCE.md E21.`,
})
</script>

<template>
  <DeckHeading size="md">
    Every PR waits on me
  </DeckHeading>
  <div class="grid gap-12">
    <ol class="grid gap-10">
      <li v-for="(bar, index) in bars" :key="bar.key" class="row deck-rise" :style="{ '--i': index }">
        <span class="row-label">
          <strong>{{ bar.label }}</strong>
          <span class="deck-label block">{{ bar.detail }} · {{ bar.count }} PRs</span>
        </span>
        <span class="track" aria-hidden="true">
          <span class="fill deck-grow" :data-owner="bar.owner" :style="{ 'width': `${bar.width}%`, '--i': index }" />
        </span>
        <span class="value">
          <b class="deck-num">{{ bar.p50 }}</b>
          <span class="deck-label block">p90 {{ bar.p90 }}</span>
        </span>
      </li>
    </ol>
    <p class="deck-source deck-rise" :style="{ '--i': 4 }">
      Median time from PR open to merge · public repos · 15 Aug to 23 Nov 2026 · log scale
    </p>
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 560px minmax(0, 1fr) 260px;
  align-items: center;
  gap: 40px;
}

.row-label strong {
  color: var(--ui-text-highlighted);
  font-size: 40px;
  font-weight: 650;
}

.row-label .deck-label {
  font-size: 26px;
}

.track {
  height: 56px;
  border-radius: 14px;
  background: color-mix(in oklab, var(--ui-text-muted) 12%, transparent);
  overflow: hidden;
}

.fill {
  display: block;
  height: 100%;
  border-radius: 14px;
  background: var(--deck-human);
}

.fill[data-owner='factory'] {
  background: var(--deck-factory);
}

.value b {
  color: var(--ui-text-highlighted);
  font-size: 64px;
  line-height: 1;
}
</style>
