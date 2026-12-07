<script setup lang="ts">
import { defineSlide } from '#imports'
import prs from '../../../data/github/harlan-prs-2026-12.json'

/**
 * Daily median open-to-merge time across three real phases (17 Nov – 7 Dec 2026):
 * - Review on (17–25 Nov): 38 min median (noisy, peaks at 151m)
 * - Review off (26–28 Nov): 14 min median
 * - Back on (29 Nov–7 Dec): 9 min median (10 min excl. onboarding chores) with newer models
 */
const dateFmt = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const fmtDay = (iso: string) => dateFmt.format(new Date(iso))

const on = prs.windows.find(w => w.id === 'reviewOn')!
const off = prs.windows.find(w => w.id === 'reviewOff')!
const back = prs.windows.find(w => w.id === 'backOn')!

const sides = [
  { window: on, owner: 'neutral', label: 'Review on' },
  { window: off, owner: 'human', label: 'Review off' },
  { window: back, owner: 'factory', label: 'Back on' },
] as const

const days = prs.days
/** Visual scale caps cleanly at 90m so the 38m -> 14m -> 9m drop is unmistakable; 151m peak gets an explicit label. */
const capMin = 90
const chartH = 420
const barHeight = (min: number) => Math.max(12, Math.round((Math.min(min, capMin) / capMin) * chartH))
const refY = (min: number) => Math.round((Math.min(min, capMin) / capMin) * chartH)

const offAt = days.findIndex(d => d.phase === 'reviewOff')
const backAt = days.findIndex(d => d.phase === 'backOn')

defineSlide({
  title: 'Do we need to review every PR?',
  chapter: 'What next?',
})
</script>

<template>
  <DeckHeading size="md">
    Do we need to review every PR?
  </DeckHeading>

  <div class="off">
    <div class="stat-col">
      <DeckStat
        v-for="(side, index) in sides"
        :key="side.label"
        class="median deck-rise"
        :data-owner="side.owner"
        size="lg"
        :label="side.label"
        :value="side.window.p50Minutes"
        unit="min"
        :owner="side.owner"
        :style="{ '--i': index * 0.15 }"
      />
    </div>

    <figure
      class="chart-wrap deck-rise"
      :style="{ '--i': 0.4 }"
      role="img"
      aria-label="Daily median open-to-merge time from 17 November to 7 December 2026: Review on median 38 minutes (peaks at 151m), Review off median 14 minutes, Review back on median 9 minutes as newer models and tighter gates ship."
    >
      <div class="chart-head">
        <span class="chart-title">Median time to merge (min / day)</span>
        <span class="chart-range">{{ fmtDay(days[0]!.date) }} – {{ fmtDay(days.at(-1)!.date) }}</span>
      </div>

      <div class="plot" :style="{ height: `${chartH}px` }">
        <!-- Horizontal phase median reference lines -->
        <span class="ref-line on" :style="{ bottom: `${refY(on.p50Minutes)}px` }">
          <code>{{ on.p50Minutes }}m</code>
        </span>
        <span class="ref-line off-ref" :style="{ bottom: `${refY(off.p50Minutes)}px` }">
          <code>{{ off.p50Minutes }}m</code>
        </span>
        <span class="ref-line back-ref" :style="{ bottom: `${refY(back.p50Minutes)}px` }">
          <code>{{ back.p50Minutes }}m</code>
        </span>

        <!-- Daily bars grouped across the 3 phases -->
        <div class="bars">
          <div
            v-for="(entry, idx) in days"
            :key="entry.date"
            class="bar-col"
            :data-split="idx === offAt || idx === backAt || undefined"
            :data-phase="entry.phase"
          >
            <span v-if="idx === offAt" class="split-tag human-tag">Review off</span>
            <span v-if="idx === backAt" class="split-tag factory-tag">Back on</span>
            <span v-if="entry.p50Minutes > capMin" class="peak-val">{{ entry.p50Minutes }}m</span>
            <span
              class="bar deck-grow-y"
              :class="entry.phase === 'backOn' ? 'deck-tex' : entry.phase"
              :data-owner="entry.phase === 'backOn' ? 'factory' : undefined"
              :data-d="entry.phase === 'backOn' ? 3 : undefined"
              :style="{ 'height': `${barHeight(entry.p50Minutes)}px`, '--i': idx }"
            />
          </div>
        </div>
      </div>

      <div class="x-axis" aria-hidden="true">
        <span>{{ fmtDay(days[0]!.date) }}</span>
        <span :style="{ gridColumn: `${offAt + 1} / span 3` }">{{ fmtDay(days[offAt]!.date) }}</span>
        <span :style="{ gridColumn: `${backAt + 1} / span 3` }">{{ fmtDay(days[backAt]!.date) }}</span>
        <span class="x-end">{{ fmtDay(days.at(-1)!.date) }}</span>
      </div>
    </figure>
  </div>
</template>

<style scoped>
.off {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-7);
  width: 100%;
}

.stat-col {
  display: grid;
  gap: var(--deck-s-5);
}

.median + .median {
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

.median[data-owner='neutral'] :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

.median[data-owner='human'] :deep(.deck-fig),
.median[data-owner='human'] :deep(.deck-eyebrow) {
  color: var(--deck-human);
}

.median[data-owner='factory'] :deep(.deck-fig),
.median[data-owner='factory'] :deep(.deck-eyebrow) {
  color: var(--deck-factory);
}

.chart-wrap {
  display: grid;
  gap: var(--deck-s-4);
  margin: 0;
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.chart-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-4);
}

.chart-title {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.chart-range {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.plot {
  position: relative;
  border-bottom: 1px solid var(--ui-border-accented);
}

.ref-line {
  position: absolute;
  right: 0;
  left: 0;
  z-index: 3;
  border-top: 1px dashed var(--ui-border-accented);
  pointer-events: none;
}

.ref-line code {
  position: absolute;
  right: 0;
  bottom: 6px;
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--ui-bg);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 16px;
}

.ref-line.on {
  right: 57%;
  border-top-color: var(--ui-border-accented);
}

.ref-line.on code {
  right: auto;
  left: 0;
}

.ref-line.off-ref {
  left: 43%;
  right: 43%;
  border-top-color: color-mix(in oklab, var(--deck-human) 70%, transparent);
}

.ref-line.off-ref code {
  color: var(--deck-human);
}

.ref-line.back-ref {
  left: 57%;
  border-top-color: color-mix(in oklab, var(--deck-factory) 75%, transparent);
}

.ref-line.back-ref code {
  color: var(--deck-factory);
}

.bars {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(21, minmax(0, 1fr));
  align-items: end;
  gap: 10px;
  height: 100%;
}

.bar-col {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-end;
  height: 100%;
}

.bar-col[data-split]::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -6px;
  border-left: 1px dashed var(--ui-border-accented);
  content: '';
}

.split-tag {
  position: absolute;
  top: 0;
  left: 2px;
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 600;
  white-space: nowrap;
}

.human-tag {
  color: var(--deck-human);
}

.factory-tag {
  color: var(--deck-factory);
}

.peak-val {
  margin-bottom: 6px;
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 15px;
  text-align: center;
  white-space: nowrap;
}

.bar {
  display: block;
  width: 100%;
  border-radius: 3px 3px 0 0;
}

.bar.reviewOn {
  background: var(--ui-border-accented);
}

.bar.reviewOff {
  background: var(--deck-human);
}

.x-axis {
  display: grid;
  grid-template-columns: repeat(21, minmax(0, 1fr));
  gap: 10px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 18px;
  white-space: nowrap;
}

.x-end {
  grid-column: 18 / -1;
  text-align: right;
}
</style>
