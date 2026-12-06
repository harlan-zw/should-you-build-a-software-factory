<script setup lang="ts">
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import timeline from '../../../data/factory/timeline-2026-11-23.json'

/**
 * Direct sibling to 035db-bound-unattended.vue ("Cap open PRs"):
 * - Click 0: Real uncapped review-repair spiral from data/factory/timeline-2026-11-23.json (row 7):
 *   1 PR burned 19 runs over 179 minutes (12 reviews, 6 repairs, 1 conflict) before turning READY.
 * - Click 1: Hard cap at 3 review loops — pure .deck-tex cells hit solid amber MAX 3 wall
 *   and hand the PR straight over to a human (harlan-agent-blocked).
 */
const click = useDeckClickCount()
const showCap = computed(() => click.value >= 1)

const worstRuns = timeline.runs
  .filter(run => run.row === 7)
  .map((run, idx) => ({
    n: idx + 1,
    work: run.work,
    outcome: run.outcome,
    kind: run.outcome === 'READY'
      ? 'ready'
      : run.work === 'repair'
        ? 'repair'
        : 'blocked',
  }))

const spanMins = Math.round(
  Math.max(...timeline.runs.filter(r => r.row === 7).map(r => r.end))
  - Math.min(...timeline.runs.filter(r => r.row === 7).map(r => r.start)),
)
const reviewCount = worstRuns.filter(r => r.work === 'review').length
const repairCount = worstRuns.filter(r => r.work === 'repair').length
const conflictCount = worstRuns.filter(r => r.work === 'conflict').length

const cappedAttempts = [
  { n: 1, density: 1 as const },
  { n: 2, density: 2 as const },
  { n: 3, density: 3 as const },
]

defineSlide({
  title: 'Cap review loops',
  chapter: 'Lessons',
  loop: 'factory',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    Cap review loops
  </DeckHeading>

  <div class="cap">
    <!-- Click 0: Real uncapped review loop from 23 Nov timeline (row 7) -->
    <section
      class="spiral deck-rise"
      :data-dim="showCap || undefined"
      :aria-label="`Real example from 23 November: one pull request took ${worstRuns.length} runs over ${spanMins} minutes (${reviewCount} reviews, ${repairCount} repairs, ${conflictCount} conflict) before turning ready.`"
    >
      <div class="spiral-head">
        <div class="spiral-nums">
          <b class="deck-fig fail-fig">{{ worstRuns.length }}</b>
          <span class="unit">runs · {{ spanMins }} min · 1 PR</span>
        </div>
        <span class="spiral-breakdown">
          {{ reviewCount }} reviews · {{ repairCount }} repairs · {{ conflictCount }} conflict
        </span>
      </div>

      <div class="spiral-strip" aria-hidden="true">
        <span
          v-for="run in worstRuns"
          :key="run.n"
          class="rcell"
          :class="[run.kind, run.kind === 'repair' ? 'deck-tex' : '']"
          :data-d="run.kind === 'repair' ? 2 : undefined"
        />
      </div>

      <div class="spiral-legend" aria-hidden="true">
        <span><i class="sw blocked" />blocked / failed</span>
        <span><i class="sw repair deck-tex" data-d="2" />repair</span>
        <span><i class="sw ready" />ready</span>
        <span class="source-note">23 Nov live trace</span>
      </div>
    </section>

    <!-- Click 1: Hard cap at 3 loops -> amber MAX 3 wall -> Human takeover -->
    <section
      v-if="showCap"
      class="fix deck-rise"
      aria-label="Fix: cap at 3 review loops, hit a solid amber MAX 3 wall, and hand the PR over to a human with harlan-agent-blocked."
    >
      <div class="fix-head">
        <div class="count">
          <b class="deck-fig">3<span class="slash">/</span>3</b>
          <span class="unit">review loops</span>
        </div>

        <DeckChip owner="human" mono size="small">
          hand over to human
        </DeckChip>
      </div>

      <div class="track">
        <div class="attempts">
          <div v-for="item in cappedAttempts" :key="item.n" class="slot">
            <span class="cell attempt deck-tex" :data-d="item.density" aria-hidden="true" />
            <code class="slot-n">#{{ item.n }} review → fix</code>
          </div>
        </div>

        <div class="wall" aria-hidden="true">
          <span class="wall-bar" />
          <span class="wall-tag">MAX 3</span>
        </div>

        <div class="handoff" data-owner="human">
          <img src="/harlan.png" alt="" width="64" height="64" class="handoff-avatar">
          <div class="handoff-text">
            <strong class="handoff-title">Human</strong>
            <code class="handoff-label">harlan-agent-blocked</code>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cap {
  display: grid;
  gap: var(--deck-s-7);
  width: 100%;
  margin-top: var(--deck-s-5);
}

/* Click 0: 19-run real spiral */
.spiral {
  display: grid;
  gap: var(--deck-s-4);
  transition: opacity 0.35s var(--deck-ease);
}

.spiral[data-dim] {
  opacity: 0.52;
}

.spiral-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-6);
}

.spiral-nums {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-4);
}

.fail-fig {
  color: var(--deck-fail);
  font-size: var(--deck-fs-stat-lg);
  line-height: 0.9;
}

.spiral-breakdown {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.spiral-strip {
  display: grid;
  grid-template-columns: repeat(19, minmax(0, 1fr));
  gap: 8px;
}

.rcell {
  display: block;
  height: 76px;
}

.rcell.blocked {
  border: 1px solid color-mix(in oklab, var(--deck-fail) 70%, transparent);
  background: color-mix(in oklab, var(--deck-fail) 30%, transparent);
}

.rcell.repair {
  border: 1px solid color-mix(in oklab, var(--deck-factory) 65%, transparent);
}

.rcell.ready {
  border: 1px solid var(--deck-pass);
  background: var(--deck-pass);
}

.spiral-legend {
  display: flex;
  align-items: center;
  gap: var(--deck-s-6);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.spiral-legend span {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.source-note {
  margin-left: auto;
  color: var(--ui-text-dimmed);
}

.sw {
  display: inline-block;
  width: 14px;
  height: 14px;
}

.sw.blocked {
  border: 1px solid var(--deck-fail);
  background: color-mix(in oklab, var(--deck-fail) 35%, transparent);
}

.sw.repair {
  border: 1px solid var(--deck-factory);
}

.sw.ready {
  background: var(--deck-pass);
}

/* Click 1: MAX 3 cap -> Human handoff */
.fix {
  display: grid;
  gap: var(--deck-s-5);
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border-accented);
}

.fix-head {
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
  font-size: var(--deck-fs-stat);
  line-height: 0.9;
}

.slash {
  margin: 0 var(--deck-s-1);
  color: var(--ui-text-dimmed);
}

.unit {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
}

.track {
  display: grid;
  grid-template-columns: 3fr auto 1.6fr;
  align-items: start;
  gap: var(--deck-s-4);
}

.attempts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.slot {
  display: grid;
  gap: var(--deck-s-2);
}

.cell {
  display: block;
  width: 100%;
  height: 84px;
}

.cell.attempt {
  border: 1px solid color-mix(in oklab, var(--deck-factory) 60%, transparent);
}

.slot-n {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}

/* Solid amber cap wall */
.wall {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-2);
  padding: 0 var(--deck-s-2);
  margin-top: -14px;
}

.wall-bar {
  display: block;
  width: 8px;
  height: 112px;
  background: var(--deck-human);
}

.wall-tag {
  color: var(--deck-human);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  font-weight: 700;
  white-space: nowrap;
}

/* Open-canvas human handoff */
.handoff {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  height: 84px;
  padding-left: var(--deck-s-3);
}

.handoff-avatar {
  flex: none;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 3px var(--deck-human);
}

.handoff-text {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.handoff-title {
  color: var(--deck-human);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.handoff-label {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}
</style>
