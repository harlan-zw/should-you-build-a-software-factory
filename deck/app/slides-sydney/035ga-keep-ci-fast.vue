<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Four visual CI patterns that keep agent PRs moving without blowing up runner minutes or RAM.
 * Built natively in the Sydney design language: minimal labels, diagrams carry the meaning.
 */
const cheapChecks = ['lint', 'types', 'unit']

defineSlide({
  title: 'Keep CI fast',
  chapter: 'Takeaways',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Keep CI fast
  </DeckHeading>

  <ol class="grid-cards" aria-label="Four CI optimizations: run cheap checks first, smoke tests on PR and full matrix on main, cancel superseded runs with concurrency, and keep scratch tests out of the permanent suite">
    <!-- 1. Cheap checks first -->
    <li class="card deck-panel deck-rise" :style="{ '--i': 0 }">
      <header class="card-head">
        <UIcon name="i-lucide-filter" class="head-ico" aria-hidden="true" />
        <strong class="card-title">Cheap checks first</strong>
      </header>

      <div class="viz gate-viz" aria-label="lint, types, and unit gate the build">
        <div class="cheap-col">
          <span v-for="check in cheapChecks" :key="check" class="mini-pill fast">
            <UIcon name="i-lucide-zap" class="mini-ico" aria-hidden="true" />
            {{ check }}
          </span>
        </div>
        <span class="arrow-sep" aria-hidden="true">→</span>
        <span class="gate-bar" aria-hidden="true" />
        <span class="arrow-sep" aria-hidden="true">→</span>
        <span class="mini-pill heavy">
          <UIcon name="i-lucide-package" class="mini-ico" aria-hidden="true" />
          build
        </span>
      </div>
    </li>

    <!-- 2. Smoke on PR, full on main -->
    <li class="card deck-panel deck-rise" :style="{ '--i': 0.2 }">
      <header class="card-head">
        <UIcon name="i-lucide-git-branch" class="head-ico" aria-hidden="true" />
        <strong class="card-title">Smoke on PR, full on main</strong>
      </header>

      <div class="viz lane-viz">
        <div class="lane">
          <span class="lane-tag">PR</span>
          <div class="bar-track">
            <span class="bar fast-bar">smoke</span>
          </div>
        </div>
        <div class="lane">
          <span class="lane-tag">main</span>
          <div class="bar-track">
            <span class="bar full-bar">full matrix + E2E</span>
          </div>
        </div>
      </div>
    </li>

    <!-- 3. Cancel stale runs -->
    <li class="card deck-panel deck-rise" :style="{ '--i': 0.4 }">
      <header class="card-head">
        <UIcon name="i-lucide-ban" class="head-ico" aria-hidden="true" />
        <strong class="card-title">Cancel stale runs</strong>
        <code class="badge-code">concurrency</code>
      </header>

      <div class="viz cancel-viz">
        <div class="run-row cancelled">
          <UIcon name="i-lucide-x-circle" class="run-ico" aria-hidden="true" />
          <span class="run-label">push #1</span>
          <span class="run-bar cut-bar" />
          <span class="run-state">cancelled</span>
        </div>
        <div class="run-row active">
          <UIcon name="i-lucide-play-circle" class="run-ico" aria-hidden="true" />
          <span class="run-label">push #2</span>
          <span class="run-bar live-bar" />
          <span class="run-state">running</span>
        </div>
      </div>
    </li>

    <!-- 4. Scratch tests -->
    <li class="card deck-panel deck-rise" :style="{ '--i': 0.6 }">
      <header class="card-head">
        <UIcon name="i-lucide-flask-conical" class="head-ico" aria-hidden="true" />
        <strong class="card-title">Keep scratch tests out</strong>
      </header>

      <div class="viz scratch-viz">
        <div class="bucket scratch">
          <UIcon name="i-lucide-trash-2" class="bucket-ico" aria-hidden="true" />
          <code>.scratch/</code>
          <span class="bucket-tag">discard</span>
        </div>
        <span class="arrow-sep" aria-hidden="true">→</span>
        <div class="bucket keep">
          <UIcon name="i-lucide-shield-check" class="bucket-ico" aria-hidden="true" />
          <code>tests/</code>
          <span class="bucket-tag">durable</span>
        </div>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.grid-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-6);
}

.card {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: var(--deck-s-5);
  min-height: 292px;
  padding: var(--deck-s-6);
}

.card-head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border);
}

.head-ico {
  flex: none;
  width: 30px;
  height: 30px;
  color: var(--deck-factory);
}

.card-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 34px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.badge-code {
  margin-left: auto;
  padding: 4px 12px;
  border: 1px solid var(--ui-border-accented);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 16px;
}

.viz {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 1. Cheap checks first */
.gate-viz {
  gap: 18px;
}

.cheap-col {
  display: flex;
  gap: 10px;
}

.mini-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border: 1.5px solid var(--ui-border-accented);
  border-radius: 12px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 600;
}

.mini-pill.fast {
  border-color: color-mix(in oklab, var(--deck-pass) 55%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-pass) 10%, var(--ui-bg));
}

.mini-pill.fast .mini-ico {
  color: var(--deck-pass);
}

.mini-pill.heavy {
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-factory) 14%, var(--ui-bg));
  padding: 16px 26px;
}

.mini-pill.heavy .mini-ico {
  color: var(--deck-factory);
}

.mini-ico {
  width: 20px;
  height: 20px;
}

.gate-bar {
  width: 6px;
  height: 64px;
  border-radius: 3px;
  background: var(--deck-human);
}

.arrow-sep {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 24px;
}

/* 2. Smoke vs Full */
.lane-viz {
  flex-direction: column;
  align-items: stretch;
  gap: 18px;
  width: 100%;
}

.lane {
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  align-items: center;
  gap: 16px;
}

.lane-tag {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 650;
  text-align: right;
}

.bar-track {
  display: flex;
  align-items: stretch;
  height: 46px;
  padding: 4px;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  background: var(--ui-bg);
}

.bar {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 16px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 650;
  white-space: nowrap;
}

.fast-bar {
  width: 28%;
  background: color-mix(in oklab, var(--deck-pass) 24%, var(--ui-bg));
  border: 1px solid color-mix(in oklab, var(--deck-pass) 60%, transparent);
  color: var(--deck-pass);
}

.full-bar {
  width: 100%;
  background: color-mix(in oklab, var(--deck-factory) 22%, var(--ui-bg));
  border: 1px solid color-mix(in oklab, var(--deck-factory) 55%, transparent);
  color: var(--ui-text-highlighted);
}

/* 3. Cancel stale runs */
.cancel-viz {
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
}

.run-row {
  display: grid;
  grid-template-columns: 24px 96px minmax(0, 1fr) 110px;
  align-items: center;
  gap: 14px;
  font-family: var(--font-mono);
  font-size: 18px;
}

.run-ico {
  width: 22px;
  height: 22px;
}

.run-row.cancelled {
  color: var(--ui-text-dimmed);
}

.run-row.cancelled .run-label {
  text-decoration: line-through;
}

.run-row.active {
  color: var(--ui-text-highlighted);
}

.run-row.active .run-ico {
  color: var(--deck-factory);
}

.run-bar {
  display: block;
  height: 16px;
  border-radius: 999px;
}

.cut-bar {
  width: 42%;
  border: 1.5px dashed var(--ui-border-accented);
  background: transparent;
}

.live-bar {
  width: 88%;
  background: var(--deck-factory);
}

.run-state {
  text-align: right;
  font-size: 16px;
}

.run-row.active .run-state {
  color: var(--deck-factory);
  font-weight: 600;
}

/* 4. Scratch tests */
.scratch-viz {
  gap: 24px;
  width: 100%;
}

.bucket {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  padding: 20px 22px;
  border: 1.5px solid var(--ui-border-accented);
  border-radius: 14px;
  background: var(--ui-bg);
  font-family: var(--font-mono);
  font-size: 22px;
}

.bucket.scratch {
  border-style: dashed;
  color: var(--ui-text-dimmed);
}

.bucket.keep {
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-factory) 12%, var(--ui-bg));
  color: var(--ui-text-highlighted);
}

.bucket-ico {
  flex: none;
  width: 26px;
  height: 26px;
}

.bucket.keep .bucket-ico {
  color: var(--deck-factory);
}

.bucket-tag {
  margin-left: auto;
  font-size: 15px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  opacity: 0.78;
}
</style>
