<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Four CI patterns that keep agent PRs moving without blowing up runner minutes or RAM.
 * Open hairline 2x2 grid using square cells and the DESIGN.md two-owner contract.
 */
const cheapChecks = ['lint', 'types', 'unit']

defineSlide({
  title: 'Keep CI fast',
  chapter: 'Lessons',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Keep CI fast
  </DeckHeading>

  <ol class="patterns" aria-label="Four CI optimizations: run cheap checks before build, smoke on PR and full matrix on main, cancel stale runs with concurrency, and keep scratch tests out of the permanent suite">
    <!-- 1. Cheap checks first -->
    <li class="quad deck-rise" :style="{ '--i': 0 }">
      <header class="quad-head">
        <strong class="quad-title">Cheap checks first</strong>
      </header>

      <div class="viz gate-viz" aria-label="lint, types, and unit gate the build">
        <div class="cheap-group">
          <DeckChip v-for="check in cheapChecks" :key="check" owner="neutral" mono size="meta">
            {{ check }}
          </DeckChip>
        </div>
        <span class="gate-rule" aria-hidden="true" />
        <DeckChip owner="factory" mono size="meta">
          build
        </DeckChip>
      </div>
    </li>

    <!-- 2. Smoke on PR, full on main -->
    <li class="quad deck-rise" :style="{ '--i': 0.16 }">
      <header class="quad-head">
        <strong class="quad-title">Smoke on PR, full on main</strong>
      </header>

      <div class="viz rows-viz">
        <div class="bar-row">
          <code class="row-key">PR</code>
          <DeckCellBar :value="4" :max="16" :cells="16" owner="neutral" label="PR runs fast smoke suite" />
          <span class="row-note">smoke</span>
        </div>
        <div class="bar-row">
          <code class="row-key">main</code>
          <DeckCellBar :value="16" :max="16" :cells="16" owner="factory" label="main runs full matrix and E2E" />
          <span class="row-note hot">matrix + E2E</span>
        </div>
      </div>
    </li>

    <!-- 3. Cancel stale runs -->
    <li class="quad deck-rise" :style="{ '--i': 0.32 }">
      <header class="quad-head">
        <strong class="quad-title">Cancel stale runs</strong>
        <DeckChip owner="factory" mono size="meta">
          concurrency
        </DeckChip>
      </header>

      <div class="viz rows-viz">
        <div class="bar-row">
          <code class="row-key dim strike">push #1</code>
          <span class="cut-strip" role="img" aria-label="push 1 cancelled partway through">
            <span v-for="n in 16" :key="n" class="sq" :class="n <= 6 ? 'cut' : 'empty'" />
          </span>
          <span class="row-note dim">cancelled</span>
        </div>
        <div class="bar-row">
          <code class="row-key">push #2</code>
          <DeckCellBar :value="14" :max="16" :cells="16" owner="factory" label="push 2 running" />
          <span class="row-note hot">running</span>
        </div>
      </div>
    </li>

    <!-- 4. Keep scratch tests out -->
    <li class="quad deck-rise" :style="{ '--i': 0.48 }">
      <header class="quad-head">
        <strong class="quad-title">Keep scratch tests out</strong>
      </header>

      <div class="viz rows-viz">
        <div class="bar-row">
          <code class="row-key dim">.scratch/</code>
          <span class="cut-strip" role="img" aria-label="scratch tests discarded">
            <span v-for="n in 12" :key="n" class="sq" :class="n <= 5 ? 'cut' : 'empty'" />
          </span>
          <span class="row-note dim">discard</span>
        </div>
        <div class="bar-row">
          <code class="row-key">tests/</code>
          <DeckCellBar :value="12" :max="12" :cells="12" owner="factory" label="durable tests kept in suite" />
          <span class="row-note hot">durable</span>
        </div>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.patterns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
  margin-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border-accented);
}

.quad {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: var(--deck-s-6);
  min-height: 280px;
  padding: var(--deck-s-6) var(--deck-s-7) var(--deck-s-6) 0;
  border-bottom: 1px solid var(--ui-border);
}

.quad:nth-child(even) {
  padding-right: 0;
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.quad-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
}

.quad-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.viz {
  display: flex;
  align-items: center;
}

/* 1. Cheap checks first */
.gate-viz {
  gap: var(--deck-s-5);
}

.cheap-group {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.gate-rule {
  display: block;
  width: 2px;
  height: 56px;
  background: var(--ui-border-accented);
}

/* 2, 3, 4. Square-cell bar rows */
.rows-viz {
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: var(--deck-s-5);
  width: 100%;
}

.bar-row {
  display: grid;
  grid-template-columns: 124px minmax(0, 1fr) 148px;
  align-items: center;
  gap: var(--deck-s-4);
  --cell-h: 24px;
  --cell-gap: 5px;
}

.row-key {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  font-weight: 600;
  white-space: nowrap;
}

.row-key.dim {
  color: var(--ui-text-dimmed);
}

.row-key.strike {
  text-decoration: line-through;
}

.row-note {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  text-align: right;
  white-space: nowrap;
}

.row-note.dim {
  color: var(--ui-text-dimmed);
}

.row-note.hot {
  color: var(--deck-factory);
  font-weight: 600;
}

.cut-strip {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: var(--cell-gap);
  height: var(--cell-h);
}

.sq {
  position: relative;
  display: block;
}

.sq.cut {
  border: 1px dashed var(--ui-border-accented);
}

.sq.empty::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}
</style>
