<script setup lang="ts">
import type { Question } from '#shared/room'
import { computed } from 'vue'
import { percentOf } from '#shared/room'
import { useRoom } from '~/composables/useRoom'

/**
 * Live Block vs Fold tally for the room's vote on one Review finding.
 * `compact` is a small chip; the slide positions it. Both sides are the
 * room's votes, so both are plain ink: two cell bars, one per side.
 */
const { open, compact = false } = defineProps<{
  question: 'block'
  open?: Question
  compact?: boolean
}>()

const { state, stageError } = useRoom(() => open)
const votes = computed(() => state.value?.summary.votes ?? { count: 0, block: 0, fold: 0 })
const blockPct = computed(() => percentOf(votes.value.block, votes.value.count))
const foldPct = computed(() => percentOf(votes.value.fold, votes.value.count))
const countLabel = computed(() => votes.value.count ? `${votes.value.count} ${votes.value.count === 1 ? 'vote' : 'votes'}` : 'No votes yet')
const show = (pct: number | null) => pct === null ? '–' : `${pct}%`

const sides = computed(() => [
  { id: 'block', label: 'Block the merge', short: 'Block', votes: votes.value.block, pct: blockPct.value },
  { id: 'fold', label: 'Fold it, non-blocking', short: 'Fold', votes: votes.value.fold, pct: foldPct.value },
])
const max = computed(() => Math.max(1, votes.value.count))
</script>

<template>
  <div v-if="compact" class="chip" aria-live="polite">
    <span class="chip-head">
      <strong class="chip-title">Would you block it?</strong>
      <span class="chip-count">{{ countLabel }}</span>
    </span>
    <span v-for="side in sides" :key="side.id" class="chip-row">
      <span class="chip-name">{{ side.short }}</span>
      <DeckCellBar class="chip-cells" :value="side.votes" :max :cells="10" owner="room" :label="`${side.short}: ${show(side.pct)}`" />
      <span class="chip-pct">{{ show(side.pct) }}</span>
    </span>
    <span v-if="stageError" class="warn">{{ stageError }}</span>
  </div>
  <div v-else class="tally" aria-live="polite">
    <div v-for="side in sides" :key="side.id" class="side">
      <span class="side-head">
        <span class="side-label">{{ side.label }}</span>
        <span class="side-count">{{ side.votes }}</span>
      </span>
      <DeckCellBar class="side-cells" :value="side.votes" :max :cells="20" owner="room" :label="`${side.label}: ${show(side.pct)}`" />
      <b class="deck-fig big" :data-empty="side.pct === null || undefined">{{ show(side.pct) }}</b>
    </div>
    <p class="foot">
      <span>{{ countLabel }}</span>
      <span v-if="stageError" class="warn">{{ stageError }}</span>
    </p>
  </div>
</template>

<style scoped>
/* The room is plain ink: outlined cells with a dot field, as in RoomBudgetBars.
   These override DeckCellBar's solid fill. */
.tally .side :deep(.cell-bar .cell.full),
.tally .side :deep(.cell-bar .cell.part),
.chip .chip-row :deep(.cell-bar .cell.full),
.chip .chip-row :deep(.cell-bar .cell.part) {
  box-shadow: inset 0 0 0 2px var(--ui-text-highlighted);
  background: radial-gradient(circle, var(--ui-text-highlighted) 1.5px, transparent 2px) center / 6px 6px;
}

.tally {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-5) var(--deck-s-6);
}

.side {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  align-items: center;
}

.side-head {
  display: grid;
  gap: var(--deck-s-1);
}

.side-label {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-lead);
  font-weight: 600;
  line-height: 1.15;
}

.side-count {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.side-cells {
  --cell-h: 48px;
  --cell-gap: 8px;
}

.big {
  min-width: 3.2ch;
  font-size: var(--deck-fs-stat-lg);
  text-align: right;
}

.big[data-empty] {
  color: var(--ui-text-dimmed);
}

.foot,
.chip-count {
  display: flex;
  justify-content: space-between;
  gap: var(--deck-s-4);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.foot {
  grid-column: 1 / -1;
}

.chip {
  display: grid;
  gap: var(--deck-s-2);
  width: 500px;
  padding: var(--deck-s-3) var(--deck-s-4);
  border: 1px solid var(--ui-border);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
}

.chip-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-3);
  white-space: nowrap;
}

.chip-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
  font-weight: var(--wght-title);
  line-height: 1.2;
}

.chip-row {
  display: grid;
  grid-template-columns: 4.5ch minmax(0, 1fr) 4.5ch;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  line-height: 1.2;
}

.chip-pct {
  color: var(--ui-text-highlighted);
  text-align: right;
}

.chip-cells {
  --cell-h: 20px;
  --cell-gap: 5px;
}

.chip-count {
  font-size: var(--deck-fs-caption);
}

.warn {
  color: var(--deck-fail);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}
</style>
