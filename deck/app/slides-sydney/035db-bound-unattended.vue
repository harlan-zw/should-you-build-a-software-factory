<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * WIP limit lesson opening the Lessons chapter:
 * 50 open PRs hit a hard flat-amber MAX 50 wall -> factory pauses all new PRs,
 * forcing a human decision (merge or close) before the next PR unlocks.
 * Uses pure DESIGN.md square .deck-tex cells (no text overlaid on dither texture).
 */

/** 10 cells representing 50 open PRs (5 PRs per cell), plus 5 paused cells beyond the wall. */
const openCells = 10
const pausedCells = 5

defineSlide({
  title: 'Cap open PRs',
  chapter: 'Lessons',
  loop: 'factory',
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
</style>
