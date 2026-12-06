<script setup lang="ts">
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

/**
 * WIP limit lesson opening the Lessons chapter:
 * - Click 0: 50 open PRs hit a hard flat-amber MAX 50 wall -> factory pauses all new PRs.
 * - Click 1: forces a human decision (merge or close) before the next PR unlocks,
 *   pushing existing work all the way through instead of hoarding stale branches.
 * Uses pure DESIGN.md square .deck-tex cells (no text overlaid on dither texture).
 */
const click = useDeckClickCount()
const showPayoff = computed(() => click.value >= 1)

/** 10 cells representing 50 open PRs (5 PRs per cell), plus 5 paused cells beyond the wall. */
const openCells = 10
const pausedCells = 5

defineSlide({
  title: 'Cap open PRs',
  chapter: 'Lessons',
  loop: 'factory',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    Cap open PRs
  </DeckHeading>

  <div class="wip">
    <div class="top deck-rise">
      <div class="count">
        <b class="deck-fig">50<span class="slash">/</span>50</b>
        <span class="unit">open PRs</span>
      </div>

      <DeckChip owner="human" mono size="small">
        new PRs paused
      </DeckChip>
    </div>

    <!-- Pure cell bar: 10 violet cells (= 50 open PRs) hitting flat-amber MAX 50 wall, 5 paused slots beyond -->
    <div class="track deck-rise" :style="{ '--i': 0.2 }" role="img" aria-label="50 of 50 open PRs full in violet, hitting a solid amber MAX 50 wall; new PRs wait paused beyond the wall">
      <div class="active-col">
        <div class="active-group">
          <span
            v-for="n in openCells"
            :key="`open-${n}`"
            class="cell open deck-tex"
            :data-d="n > 7 ? 3 : n > 3 ? 2 : 1"
            aria-hidden="true"
          />
        </div>
        <div class="scale-row" aria-hidden="true">
          <code>0</code>
          <code>50 open PRs</code>
        </div>
      </div>

      <div class="wall" aria-hidden="true">
        <span class="wall-bar" />
        <span class="wall-tag">MAX 50</span>
      </div>

      <div class="paused-col">
        <div class="paused-group">
          <span v-for="n in pausedCells" :key="`wait-${n}`" class="cell paused" aria-hidden="true" />
        </div>
        <span class="paused-label">paused</span>
      </div>
    </div>

    <!-- Click 1: Why the cap works — forces decisions & pushes work through -->
    <div v-if="showPayoff" class="payoff deck-rise" aria-label="Merge or close one open PR to unlock the next: forces decisions and pushes existing work through">
      <div class="step" data-owner="human">
        <span class="deck-eyebrow human-eye">Forces decisions</span>
        <strong class="step-title human-title">Merge or close one</strong>
      </div>

      <span class="arrow" aria-hidden="true">→</span>

      <div class="step" data-owner="factory">
        <span class="deck-eyebrow factory-eye">Pushes work through</span>
        <strong class="step-title">Next PR unlocks</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wip {
  display: grid;
  gap: var(--deck-s-8);
  width: 100%;
  margin-top: var(--deck-s-6);
}

.top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--deck-s-6);
}

.count {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-4);
}

.count b {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat-lg);
  line-height: 0.9;
}

.slash {
  margin: 0 var(--deck-s-2);
  color: var(--ui-text-dimmed);
}

.unit {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
}

/* WIP limit bar */
.track {
  display: grid;
  grid-template-columns: 10fr auto 5fr;
  align-items: start;
  gap: var(--deck-s-4);
}

.active-col,
.paused-col {
  display: grid;
  gap: var(--deck-s-2);
}

.active-group {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 8px;
}

.paused-group {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.cell {
  display: block;
  width: 100%;
  height: 104px;
}

.cell.open {
  border: 1px solid color-mix(in oklab, var(--deck-factory) 60%, transparent);
}

.scale-row {
  display: flex;
  justify-content: space-between;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  line-height: 1;
}

.cell.paused {
  border: 1.5px dashed var(--ui-border-accented);
  opacity: 0.35;
}

.paused-label {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  letter-spacing: 0.08em;
  text-align: center;
  text-transform: uppercase;
  line-height: 1;
}

/* Solid amber WIP wall */
.wall {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-2);
  padding: 0 var(--deck-s-2);
  margin-top: -16px;
}

.wall-bar {
  display: block;
  width: 8px;
  height: 136px;
  background: var(--deck-human);
}

.wall-tag {
  color: var(--deck-human);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  font-weight: 700;
  white-space: nowrap;
}

/* Click 1 payoff */
.payoff {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-7);
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border-accented);
}

.step {
  display: grid;
  gap: var(--deck-s-2);
}

.human-eye {
  color: var(--deck-human);
}

.factory-eye {
  color: var(--deck-factory);
}

.step-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.human-title {
  color: var(--deck-human);
}

.arrow {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-card);
  line-height: 1;
}
</style>
