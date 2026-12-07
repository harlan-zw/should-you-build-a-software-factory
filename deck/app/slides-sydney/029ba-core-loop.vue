<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * The factory's closed core loop:
 * Event Stream (PRs, issues, alerts, anything) → Triage → CI → Review → Merge (amber human gate) → Verify.
 * Any CI failure, Review finding, or post-merge Verify failure routes to Repair,
 * which patches and loops back through CI and Review (up to 3 rounds).
 */
const eventPath = 'M 118 336 L 118 214'

const happyPaths = [
  'M 236 148 L 316 148',
  'M 562 148 L 664 148',
  'M 930 148 L 1044 148',
  'M 1286 148 L 1398 148',
]

const ciFailPath = 'M 510 204 C 510 278, 720 262, 720 326'
const reviewFailPath = 'M 802 204 L 802 326'
const verifyFailPath = 'M 1544 204 L 1544 364 Q 1544 392, 1516 392 L 940 392'
const retryPath = 'M 674 392 L 428 392 Q 400 392, 400 364 L 400 214'

defineSlide({
  title: 'Core Loop',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Core Loop
  </DeckHeading>

  <div class="stage deck-rise" role="img" aria-label="Core Loop: an Event Stream of PRs, issues, or alerts feeds into Triage, which flows into CI, Review, Merge, and Verify. CI failures, Review issues, and post-merge Verify failures all route into Repair, which loops back into CI and Review for up to 3 rounds.">
    <!-- Dashed inner PR loop boundary around CI, Review, and Repair -->
    <div class="loop-frame" aria-hidden="true" />

    <!-- All connecting wires & directional arrowheads -->
    <svg class="wires" viewBox="0 0 1680 510" width="1680" height="510" aria-hidden="true">
      <!-- Event Stream → Triage -->
      <path :d="eventPath" class="wire event-wire" />
      <path :d="eventPath" class="pulse event-pulse" />
      <polygon points="111,218 118,204 125,218" class="tip" />

      <!-- Happy path: Triage → CI → Review → Merge → Verify -->
      <path v-for="(d, i) in happyPaths" :key="`h-b-${i}`" :d="d" class="wire" :class="{ merge: i === 2 }" />
      <path v-for="(d, i) in happyPaths" :key="`h-p-${i}`" :d="d" class="pulse" :class="{ merge: i === 2 }" :style="{ animationDelay: `${i * 0.55}s` }" />
      <polygon points="312,141 326,148 312,155" class="tip" />
      <polygon points="660,141 674,148 660,155" class="tip" />
      <polygon points="1040,141 1054,148 1040,155" class="tip merge" />
      <polygon points="1394,141 1408,148 1394,155" class="tip" />

      <!-- Failure branches into Fix -->
      <path :d="ciFailPath" class="wire loop-wire" />
      <polygon points="713,322 720,336 727,322" class="tip loop-tip" />

      <path :d="reviewFailPath" class="wire loop-wire" />
      <polygon points="795,322 802,336 809,322" class="tip loop-tip" />

      <path :d="verifyFailPath" class="wire verify-wire" />
      <path :d="verifyFailPath" class="pulse verify-pulse" />
      <polygon points="944,385 930,392 944,399" class="tip loop-tip" />

      <!-- Return path: Fix → CI → Review -->
      <path :d="retryPath" class="wire retry-wire" />
      <path :d="retryPath" class="pulse retry-pulse" />
      <polygon points="393,218 400,204 407,218" class="tip retry-tip" />
    </svg>

    <!-- Station nodes: bespoke single-pen glyphs with square owner landing cell -->
    <div class="node deck-panel event-node" data-owner="neutral" style="left: 0; top: 336px; width: 236px;">
      <div class="event-body">
        <span class="event-head">
          <DeckGlyph name="events" owner="neutral" :size="24" class="node-glyph" />
          <strong class="event-title">Event Stream</strong>
        </span>
        <span class="event-sub">PRs · Issues · Alerts</span>
      </div>
    </div>

    <div class="node deck-panel" data-owner="factory" style="left: 0; top: 92px; width: 236px;">
      <DeckGlyph name="triage" owner="factory" :size="30" class="node-glyph" />
      <strong class="node-title">Triage</strong>
    </div>

    <div class="node deck-panel" data-owner="factory" style="left: 326px; top: 92px; width: 236px;">
      <DeckGlyph name="ci" owner="factory" :size="30" class="node-glyph" />
      <strong class="node-title">CI</strong>
    </div>

    <div class="node deck-panel" data-owner="factory" style="left: 674px; top: 92px; width: 256px;">
      <DeckGlyph name="review" owner="factory" :size="30" class="node-glyph" />
      <strong class="node-title">Review</strong>
    </div>

    <div class="node deck-panel merge-node" data-owner="human" style="left: 1054px; top: 92px; width: 232px;">
      <DeckGlyph name="merge" owner="human" :size="30" class="node-glyph" />
      <strong class="node-title human-title">Merge</strong>
    </div>

    <div class="node deck-panel" data-owner="factory" style="left: 1408px; top: 92px; width: 272px;">
      <DeckGlyph name="verify" owner="factory" :size="30" class="node-glyph" />
      <strong class="node-title">Verify</strong>
    </div>

    <div class="node deck-panel fix-node" data-owner="factory" style="left: 674px; top: 336px; width: 256px;">
      <DeckGlyph name="repair" owner="factory" :size="30" class="node-glyph" />
      <strong class="node-title">Repair</strong>
    </div>
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  width: 1680px;
  height: 510px;
  margin-inline: auto;
  margin-top: var(--deck-s-8);
}

.loop-frame {
  position: absolute;
  top: 44px;
  left: 290px;
  width: 676px;
  height: 440px;
  border: 2px dashed color-mix(in oklab, var(--deck-factory) 52%, var(--ui-border-accented));
  border-radius: 22px;
  background: color-mix(in oklab, var(--deck-factory) 5%, transparent);
}

.wires {
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
}

.wire {
  fill: none;
  stroke: var(--ui-border-accented);
  stroke-width: 2.5;
  stroke-linecap: round;
}

.wire.merge {
  stroke: color-mix(in oklab, var(--deck-human) 60%, var(--ui-border-accented));
}

.wire.loop-wire,
.wire.verify-wire {
  stroke: color-mix(in oklab, var(--deck-factory) 58%, var(--ui-border-accented));
  stroke-dasharray: 7 6;
}

.wire.retry-wire {
  stroke: var(--deck-factory);
  stroke-width: 2.75;
}

.wire.event-wire {
  stroke-dasharray: 6 5;
}

.tip {
  fill: var(--ui-border-accented);
}

.tip.merge {
  fill: var(--deck-human);
}

.tip.loop-tip,
.tip.retry-tip {
  fill: var(--deck-factory);
}

.pulse {
  fill: none;
  stroke: var(--deck-factory);
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-dasharray: 24 220;
  stroke-dashoffset: 244;
  animation: flow 2.4s linear infinite;
}

.pulse.merge {
  stroke: var(--deck-human);
}

.pulse.retry-pulse {
  stroke-dasharray: 34 380;
  stroke-dashoffset: 414;
  animation: retry-flow 2.8s linear infinite;
}

.pulse.verify-pulse {
  stroke-dasharray: 42 760;
  stroke-dashoffset: 802;
  animation: verify-flow 3.4s linear infinite;
}

.pulse.event-pulse {
  stroke: var(--ui-text-toned);
  stroke-dasharray: 22 180;
  stroke-dashoffset: 202;
  animation: flow 2.4s linear infinite;
}

@keyframes flow {
  to { stroke-dashoffset: 0; }
}

@keyframes retry-flow {
  to { stroke-dashoffset: 0; }
}

@keyframes verify-flow {
  to { stroke-dashoffset: 0; }
}

.node {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  height: 112px;
  padding: 0 22px;
  border-width: 2px;
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border-accented));
  background: var(--ui-bg-elevated);
}

.fix-node {
  background: color-mix(in oklab, var(--deck-factory) 10%, var(--ui-bg-elevated));
}

.event-node {
  border-style: dashed;
  border-color: var(--ui-border-accented);
  background: color-mix(in oklab, var(--ui-bg-elevated) 55%, var(--ui-bg));
}

.event-body {
  display: grid;
  justify-items: center;
  gap: 7px;
}

.event-head {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.event-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 26px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.event-sub {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 15px;
  line-height: 1;
  white-space: nowrap;
}

.merge-node {
  border-color: color-mix(in oklab, var(--deck-human) 75%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-human) 10%, var(--ui-bg-elevated));
  box-shadow:
    0 0 0 1px color-mix(in oklab, var(--deck-human) 38%, var(--ui-border)),
    0 2px 18px -2px color-mix(in oklab, var(--deck-human) 18%, transparent),
    inset 0 1.5px 0 0 color-mix(in oklab, var(--deck-human) 30%, transparent);
}

.node-glyph {
  color: var(--ui-text-toned);
}

.node-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 36px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.human-title {
  color: var(--deck-human);
}

@media (prefers-reduced-motion: reduce) {
  .pulse {
    animation: none;
    stroke-dasharray: none;
    stroke-dashoffset: 0;
    opacity: 0.55;
  }
}
</style>
