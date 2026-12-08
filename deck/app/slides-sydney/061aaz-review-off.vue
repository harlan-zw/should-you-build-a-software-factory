<script setup lang="ts">
import { defineSlide } from '#imports'
import prs from '../../../data/github/harlan-prs-2026-12.json'

/**
 * Daily median open-to-PR-ready time (all CI + review checks complete) across Review on vs Review off
 * (17 – 28 Nov 2026, stripping out human merge wait time):
 * - Review on (17–25 Nov): 39 min median (491 PRs, peaks at 80m)
 * - Review off (26–28 Nov): 4 min median (176 PRs, flat 3–6m — ~10x faster)
 */
const dateFmt = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const fmtDay = (iso: string) => dateFmt.format(new Date(iso))

const on = prs.windows.find(w => w.id === 'reviewOn')!
const off = prs.windows.find(w => w.id === 'reviewOff')!

const onReady = on.p50ReadyMinutes ?? on.p50Minutes
const offReady = off.p50ReadyMinutes ?? off.p50Minutes

const sides = [
  { value: onReady, owner: 'neutral', label: 'Review on', note: `${on.merged} PRs · ${on.days} days` },
  { value: offReady, owner: 'human', label: 'Review off', note: `${off.merged} PRs · ${off.days} days` },
] as const

const days = prs.days
  .filter(d => d.phase === 'reviewOn' || d.phase === 'reviewOff')
  .map(d => ({ ...d, readyMinutes: d.p50ReadyMinutes ?? d.p50Minutes }))

/** True linear scale up to 80m (highest daily median is 80m on 25 Nov — zero clipped bars). */
const capMin = 80
const chartH = 420
const barHeight = (min: number) => Math.max(12, Math.round((Math.min(min, capMin) / capMin) * chartH))
const refY = (min: number) => Math.round((Math.min(min, capMin) / capMin) * chartH)

const offAt = days.findIndex(d => d.phase === 'reviewOff')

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
      <div
        v-for="(side, index) in sides"
        :key="side.label"
        class="median deck-rise"
        :data-owner="side.owner"
        :style="{ '--i': index * 0.2 }"
      >
        <DeckStat
          size="lg"
          :label="side.label"
          :value="side.value"
          unit="min"
          :owner="side.owner"
        />
        <span class="stat-note">{{ side.note }}</span>
      </div>
    </div>

    <figure
      class="chart-wrap deck-rise"
      :style="{ '--i': 0.4 }"
      role="img"
      aria-label="Daily median open-to-PR-ready time (all checks and review complete) from 17 to 28 November 2026: Review on median 39 minutes across 491 PRs, Review off median 4 minutes across 176 PRs."
    >
      <div class="chart-head">
        <span class="chart-title">Median time to PR ready (min / day)</span>
        <span class="chart-range">{{ fmtDay(days[0]!.date) }} – {{ fmtDay(days.at(-1)!.date) }}</span>
      </div>

      <div class="plot" :style="{ height: `${chartH}px` }">
        <!-- Horizontal phase median reference lines (9 of 12 cols = 75% on, 3 of 12 = 25% off) -->
        <span class="ref-line on" :style="{ bottom: `${refY(onReady)}px` }">
          <code>{{ onReady }}m</code>
        </span>
        <span class="ref-line off-ref" :style="{ bottom: `${refY(offReady)}px` }">
          <code>{{ offReady }}m</code>
        </span>

        <!-- Daily bars across the 2 phases -->
        <div class="bars">
          <div
            v-for="(entry, idx) in days"
            :key="entry.date"
            class="bar-col"
            :data-split="idx === offAt || undefined"
            :data-phase="entry.phase"
          >
            <span v-if="idx === offAt" class="split-tag human-tag">Review off</span>
            <span
              class="bar deck-grow-y"
              :class="entry.phase"
              :style="{ 'height': `${barHeight(entry.readyMinutes)}px`, '--i': idx }"
            />
          </div>
        </div>
      </div>

      <div class="x-axis" aria-hidden="true">
        <span>{{ fmtDay(days[0]!.date) }}</span>
        <span :style="{ gridColumn: `${offAt + 1} / span 2` }">{{ fmtDay(days[offAt]!.date) }}</span>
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
  gap: var(--deck-s-6);
}

.median {
  display: grid;
  gap: 10px;
}

.median + .median {
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

.median[data-owner='neutral'] :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

.median[data-owner='human'] :deep(.deck-fig),
.median[data-owner='human'] :deep(.deck-eyebrow) {
  color: var(--deck-human);
}

.stat-note {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 19px;
  line-height: 1.2;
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
  font-size: 17px;
}

.ref-line.on {
  right: 25%;
  border-top-color: var(--ui-border-accented);
}

.ref-line.on code {
  right: auto;
  left: 0;
}

.ref-line.off-ref {
  left: 75%;
  border-top-color: color-mix(in oklab, var(--deck-human) 75%, transparent);
}

.ref-line.off-ref code {
  color: var(--deck-human);
}

.bars {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: end;
  gap: 16px;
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
  left: -9px;
  border-left: 1px dashed var(--ui-border-accented);
  content: '';
}

.split-tag {
  position: absolute;
  top: 0;
  left: 2px;
  font-family: var(--font-mono);
  font-size: 19px;
  font-weight: 600;
  white-space: nowrap;
}

.human-tag {
  color: var(--deck-human);
}

.peak-val {
  margin-bottom: 6px;
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 16px;
  text-align: center;
  white-space: nowrap;
}

.bar {
  display: block;
  width: 100%;
  border-radius: 4px 4px 0 0;
}

.bar.reviewOn {
  background: var(--ui-border-accented);
}

.bar.reviewOff {
  background: var(--deck-human);
}

.x-axis {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 18px;
  white-space: nowrap;
}

.x-end {
  grid-column: 12 / -1;
  text-align: right;
}
</style>
