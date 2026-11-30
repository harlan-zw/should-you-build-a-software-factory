<script setup lang="ts">
import type { Question } from '../../shared/room'
import { computed } from 'vue'
import { useRoom } from '~/composables/useRoom'
import { percentOf } from '../../shared/room'

/**
 * Live Block vs Fold tally for the room's vote on one Review finding.
 * `compact` is a small chip; the slide positions it.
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
</script>

<template>
  <div v-if="compact" class="chip deck-panel" aria-live="polite">
    <strong class="chip-title">Would you block it?</strong>
    <span class="chip-line">
      <span class="tone-block">Block {{ show(blockPct) }}</span> · <span class="tone-fold">Fold {{ show(foldPct) }}</span>
    </span>
    <span class="split split-thin" aria-hidden="true">
      <span class="split-block" :style="{ flexGrow: votes.block }" />
      <span class="split-fold" :style="{ flexGrow: votes.fold }" />
    </span>
    <span class="chip-count">{{ countLabel }}</span>
    <span v-if="stageError" class="warn">{{ stageError }}</span>
  </div>
  <div v-else class="tally" aria-live="polite">
    <div class="sides">
      <div class="side tone-block">
        <b class="deck-num big" :data-empty="blockPct === null || undefined">{{ show(blockPct) }}</b>
        <span class="side-label">Block the merge</span>
        <span class="side-count">{{ votes.block }}</span>
      </div>
      <div class="side tone-fold">
        <b class="deck-num big" :data-empty="foldPct === null || undefined">{{ show(foldPct) }}</b>
        <span class="side-label">Fold it, non-blocking</span>
        <span class="side-count">{{ votes.fold }}</span>
      </div>
    </div>
    <span class="split" aria-hidden="true">
      <span class="split-block" :style="{ flexGrow: votes.block }" />
      <span class="split-fold" :style="{ flexGrow: votes.fold }" />
    </span>
    <p class="foot">
      <span>{{ countLabel }}</span>
      <span v-if="stageError" class="warn">{{ stageError }}</span>
    </p>
  </div>
</template>

<style scoped>
.tone-block {
  --tone: var(--deck-human);
}

.tone-fold {
  --tone: var(--deck-factory);
}

.tally {
  display: grid;
  gap: 32px;
}

.sides {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.side {
  display: grid;
  gap: 12px;
}

.side.tone-fold {
  justify-items: end;
  text-align: right;
}

.big {
  color: var(--tone);
  font-size: 156px;
}

.big[data-empty] {
  color: var(--ui-text-dimmed);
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
  font-size: 24px;
}

.split {
  display: flex;
  height: 28px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--deck-track);
}

.split-thin {
  height: 8px;
}

.split > span {
  flex-basis: 0;
  transition: flex-grow 700ms var(--deck-ease);
}

.split-block {
  background: var(--deck-human);
}

.split-fold {
  background: var(--deck-factory);
}

.foot,
.chip-count {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 22px;
}

.chip {
  display: grid;
  gap: 10px;
  width: 460px;
  padding: 20px 24px;
}

.chip-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-sans);
  font-size: 28px;
  line-height: 1.2;
}

.chip-line {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 24px;
  line-height: 1.2;
}

.chip-line .tone-block,
.chip-line .tone-fold {
  color: var(--tone);
}

.chip-count {
  font-size: 20px;
}

.warn {
  color: var(--deck-fail);
  font-family: var(--font-mono);
  font-size: 20px;
}

@media (prefers-reduced-motion: reduce) {
  .split > span {
    transition: none;
  }
}
</style>
