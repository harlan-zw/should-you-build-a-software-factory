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
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026 after the flow review. Kept for its visual.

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
  <div class="grid gap-[var(--deck-s-7)]">
    <ol class="rows">
      <li v-for="(bar, index) in bars" :key="bar.key" class="row deck-rise" :style="{ '--i': index }">
        <span class="row-label">
          <strong class="deck-card-title">{{ bar.label }}</strong>
          <span class="deck-label block">{{ bar.detail }} · {{ bar.count }} PRs</span>
        </span>
        <DeckCellBar :value="bar.width" :max="100" :cells="16" :owner="bar.owner" :label="`${bar.label}: median ${bar.p50}, log scale`" />
        <DeckStat size="sm" :value="bar.p50">
          p90 {{ bar.p90 }}
        </DeckStat>
      </li>
    </ol>
    <p class="deck-source deck-rise" :style="{ '--i': 4 }">
      Median time from PR open to merge · public repos · 15 Aug to 23 Nov 2026 · log scale
    </p>
  </div>
</template>

<style scoped>
.rows {
  display: grid;
  gap: var(--deck-s-7);
}

.row {
  display: grid;
  grid-template-columns: 700px minmax(0, 1fr) 240px;
  align-items: center;
  gap: var(--deck-s-6);
}

.row-label .deck-label {
  margin-top: var(--deck-s-1);
}

.row :deep(.cell-bar) {
  --cell-h: 40px;
  --cell-gap: 8px;
}
</style>
