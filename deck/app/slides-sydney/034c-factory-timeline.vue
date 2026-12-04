<script setup lang="ts">
import { defineSlide } from '#imports'
import timeline from '../../../data/factory/timeline-2026-11-23.json'

/**
 * One busy afternoon on the factory's Timeline, redrawn for the stage:
 * one track per PR, from its first agent run to its last, with a solid bar
 * per run. Repair is brightest, Review is mid, conflict resolution is faint.
 * The end mark says how the run ended.
 */
const width = 1696
const minutes = 360
const deliveryHeight = 72
const lanesTop = deliveryHeight + 28
const pitch = 10.6
const barHeight = 8
const lanesHeight = timeline.rows * pitch
const axisY = lanesTop + lanesHeight + 26
const height = axisY + 16

const x = (minute: number) => minute / minutes * width
const peak = Math.max(...timeline.deliveriesPerMinute)
const deliveries = timeline.deliveriesPerMinute.map((count, minute) => ({ x: x(minute), h: count / peak * deliveryHeight }))

const tone = { review: 0.7, repair: 1, conflict: 0.4 } as const
const ended = (outcome: string) => outcome === 'BLOCKED' || outcome === 'Failed' ? 'fail' : outcome === 'READY' || outcome === 'Completed' ? 'pass' : null

const runs = timeline.runs.map(run => ({
  x: x(run.start),
  w: Math.max(3, x(run.end) - x(run.start)),
  y: lanesTop + run.row * pitch,
  opacity: tone[run.work as keyof typeof tone],
  end: ended(run.outcome),
}))

/** Each PR's track runs from its first agent run to its last. */
const tracks = Array.from({ length: timeline.rows }, (_, row) => {
  const own = timeline.runs.filter(run => run.row === row)
  const from = Math.min(...own.map(run => run.start))
  const to = Math.max(...own.map(run => run.end))
  return { x1: x(from), x2: x(to), y: lanesTop + row * pitch + barHeight / 2 }
})

/** Sydney is UTC+11 in November, so 03:00 UTC is 14:00 local. */
const ticks = Array.from({ length: 7 }, (_, hour) => ({ x: x(hour * 60), label: `${14 + hour}:00` }))

defineSlide({
  title: '187 agent runs in one afternoon',
  chapter: 'So what',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    187 agent runs in one afternoon
  </DeckHeading>
  <ul class="key deck-fade" aria-label="Timeline key">
    <li><i class="swatch sw-repair" aria-hidden="true" />Repair</li>
    <li><i class="swatch sw-review" aria-hidden="true" />Review</li>
    <li><i class="swatch sw-conflict" aria-hidden="true" />Conflict</li>
    <li><i class="tick-mark sw-pass" aria-hidden="true" /><i class="tick-mark sw-fail" aria-hidden="true" />Ready / Blocked</li>
  </ul>
  <figure class="timeline deck-rise">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="`The factory's Timeline on 23 November 2026, 2 to 8 pm: ${timeline.runs.length} agent runs across ${timeline.rows} pull requests, under a strip of webhook deliveries per minute.`">
      <defs>
        <clipPath id="reveal">
          <rect class="reveal" x="0" y="0" :width :height />
        </clipPath>
      </defs>
      <g clip-path="url(#reveal)">
        <rect v-for="(bar, index) in deliveries" :key="index" class="delivery" :x="bar.x" :y="deliveryHeight - bar.h" :width="width / minutes - 1" :height="bar.h" />
        <line v-for="(track, index) in tracks" :key="`t${index}`" class="track" :x1="track.x1" :x2="track.x2" :y1="track.y" :y2="track.y" />
        <g v-for="(run, index) in runs" :key="index">
          <rect class="run" :x="run.x" :y="run.y" :width="run.w" :height="barHeight" rx="2" :fill-opacity="run.opacity" />
          <rect v-if="run.end" :class="run.end" :x="run.x + run.w - 2" :y="run.y - 1" width="3" :height="barHeight + 2" />
        </g>
      </g>
      <line class="sweep" x1="0" x2="0" :y1="0" :y2="axisY - 14" />
      <line class="axis" x1="0" :x2="width" :y1="axisY - 14" :y2="axisY - 14" />
      <text v-for="tick in ticks" :key="tick.label" class="tick" :x="tick.x" :y="axisY + 8" :text-anchor="tick.x === 0 ? 'start' : tick.x === width ? 'end' : 'middle'">{{ tick.label }}</text>
    </svg>
  </figure>
</template>

<style scoped>
.key {
  display: flex;
  align-items: center;
  gap: var(--deck-s-6);
  margin-bottom: var(--deck-s-4);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.key li {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
}

.swatch {
  display: inline-block;
  width: 28px;
  height: 10px;
  border-radius: 2px;
  background: var(--deck-factory);
}

.sw-repair { opacity: 1; }
.sw-review { opacity: 0.7; }
.sw-conflict { opacity: 0.4; }

.tick-mark {
  display: inline-block;
  width: 5px;
  height: 16px;
}

.sw-pass { background: var(--deck-pass); }
.sw-fail { background: var(--deck-fail); }

.timeline {
  margin: 0;
}

.timeline svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.delivery {
  fill: var(--ui-text-dimmed);
}

.track {
  stroke: var(--deck-factory);
  stroke-opacity: 0.35;
  stroke-width: 2;
}

.run {
  fill: var(--deck-factory);
}

.pass {
  fill: var(--deck-pass);
}

.fail {
  fill: var(--deck-fail);
}

.axis {
  stroke: var(--ui-border-accented);
  stroke-width: 1;
}

.tick {
  fill: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 20px;
  font-size-adjust: none;
}

/* The afternoon plays out left to right, once, as the slide enters. */
.reveal {
  transform-box: fill-box;
  transform-origin: left center;
  animation: reveal 2.6s cubic-bezier(0.3, 0, 0.2, 1) both;
}

.sweep {
  stroke: var(--ui-text-highlighted);
  stroke-width: 2;
  animation: sweep 2.6s cubic-bezier(0.3, 0, 0.2, 1) both;
}

@keyframes reveal {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@keyframes sweep {
  from { transform: translateX(0); opacity: 1; }
  92% { opacity: 1; }
  to { transform: translateX(1696px); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .sweep {
    animation: none;
  }

  .sweep {
    display: none;
  }
}
</style>
