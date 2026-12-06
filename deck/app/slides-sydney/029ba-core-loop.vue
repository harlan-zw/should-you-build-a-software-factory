<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * The factory's closed GitHub PR core loop:
 * Triage → CI → Review → Merge (amber human gate, or opt-in auto-merge) → Verify (pre-push bwrap verify + optional release smoke).
 * Any CI failure, Review finding, or Verify failure routes to Repair,
 * which patches and loops back through CI and Review (up to 3 rounds, by preset).
 */
const happyPaths = [
  'M 224 148 L 304 148',
  'M 538 148 L 642 148',
  'M 928 148 L 1018 148',
  'M 1302 148 L 1378 148',
]

const ciFailPath = 'M 490 210 C 490 278, 712 262, 712 320'
const reviewFailPath = 'M 790 210 L 790 320'
const verifyFailPath = 'M 1534 210 L 1534 364 Q 1534 392, 1506 392 L 938 392'
const retryPath = 'M 652 392 L 420 392 Q 392 392, 392 364 L 392 220'

defineSlide({
  title: 'GitHub PR core loop',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    GitHub PR core loop
  </DeckHeading>

  <div class="stage deck-rise" role="img" aria-label="GitHub PR core loop: Triage flows into CI, Review, Merge (human gate or opt-in auto-merge), and Verify (pre-push bwrap verify plus optional post-release smoke). CI failures, Review findings, and Verify failures route into Repair, which loops back into CI and Review for up to 3 rounds by preset.">
    <!-- Dashed inner PR loop boundary around CI, Review, and Repair -->
    <div class="loop-frame" aria-hidden="true" />

    <!-- All connecting wires & directional arrowheads -->
    <svg class="wires" viewBox="0 0 1680 510" width="1680" height="510" aria-hidden="true">
      <!-- Happy path: Triage → CI → Review → Merge → Verify -->
      <path v-for="(d, i) in happyPaths" :key="`h-b-${i}`" :d="d" class="wire" :class="{ merge: i === 2 }" />
      <path v-for="(d, i) in happyPaths" :key="`h-p-${i}`" :d="d" class="pulse" :class="{ merge: i === 2 }" :style="{ animationDelay: `${i * 0.55}s` }" />
      <polygon points="300,141 314,148 300,155" class="tip" />
      <polygon points="638,141 652,148 638,155" class="tip" />
      <polygon points="1014,141 1028,148 1014,155" class="tip merge" />
      <polygon points="1374,141 1388,148 1374,155" class="tip" />

      <!-- Failure branches into Repair -->
      <path :d="ciFailPath" class="wire loop-wire" />
      <polygon points="705,316 712,330 719,316" class="tip loop-tip" />

      <path :d="reviewFailPath" class="wire loop-wire" />
      <polygon points="783,316 790,330 797,316" class="tip loop-tip" />

      <path :d="verifyFailPath" class="wire verify-wire" />
      <path :d="verifyFailPath" class="pulse verify-pulse" />
      <polygon points="942,385 928,392 942,399" class="tip loop-tip" />

      <!-- Return path: Repair → CI → Review -->
      <path :d="retryPath" class="wire retry-wire" />
      <path :d="retryPath" class="pulse retry-pulse" />
      <polygon points="385,224 392,210 399,224" class="tip retry-tip" />
    </svg>

    <!-- Station nodes -->
    <div class="node deck-panel" data-owner="factory" style="left: 0; top: 86px; width: 224px;">
      <div class="node-main">
        <UIcon name="i-lucide-list-filter" class="node-ico" aria-hidden="true" />
        <strong class="node-title">Triage</strong>
      </div>
    </div>

    <div class="node deck-panel" data-owner="factory" style="left: 314px; top: 86px; width: 224px;">
      <div class="node-main">
        <UIcon name="i-lucide-flask-conical" class="node-ico" aria-hidden="true" />
        <strong class="node-title">CI</strong>
      </div>
    </div>

    <div class="node deck-panel" data-owner="factory" style="left: 652px; top: 86px; width: 276px;">
      <div class="node-main">
        <UIcon name="i-lucide-scan-search" class="node-ico" aria-hidden="true" />
        <strong class="node-title">Review</strong>
      </div>
    </div>

    <div class="node deck-panel merge-node" data-owner="human" style="left: 1028px; top: 86px; width: 274px;">
      <div class="node-main">
        <UIcon name="i-lucide-git-merge" class="node-ico human-ico" aria-hidden="true" />
        <strong class="node-title human-title">Merge</strong>
      </div>
      <span class="node-sub human-sub">human gate<br>(or opt-in auto-merge)</span>
    </div>

    <div class="node deck-panel" data-owner="factory" style="left: 1388px; top: 86px; width: 292px;">
      <div class="node-main">
        <UIcon name="i-lucide-heart-pulse" class="node-ico" aria-hidden="true" />
        <strong class="node-title">Verify</strong>
      </div>
      <span class="node-sub">pre-push bwrap verify<br>+ optional release smoke</span>
    </div>

    <div class="node deck-panel repair-node" data-owner="factory" style="left: 652px; top: 330px; width: 276px;">
      <div class="node-main">
        <UIcon name="i-lucide-wrench" class="node-ico" aria-hidden="true" />
        <strong class="node-title">Repair</strong>
      </div>
      <span class="node-sub">up to 3 rounds (by preset)</span>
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
  top: 42px;
  left: 282px;
  width: 678px;
  height: 446px;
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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 124px;
  padding: 0 14px;
  border-width: 2px;
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border-accented));
  background: var(--ui-bg-elevated);
}

.node-main {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}

.node-sub {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.25;
  text-align: center;
}

.human-sub {
  color: color-mix(in oklab, var(--deck-human) 78%, var(--ui-text-toned));
}

.repair-node {
  background: color-mix(in oklab, var(--deck-factory) 10%, var(--ui-bg-elevated));
}

.merge-node {
  border-color: color-mix(in oklab, var(--deck-human) 75%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-human) 12%, var(--ui-bg-elevated));
}

.node-ico {
  flex: none;
  width: 34px;
  height: 34px;
  color: var(--deck-factory);
}

.human-ico {
  color: var(--deck-human);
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
