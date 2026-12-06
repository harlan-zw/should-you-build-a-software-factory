<script setup lang="ts">
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const click = useDeckClickCount()
const revealed = computed(() => click.value >= 1)

const { findingScores } = snapshot
const number = new Intl.NumberFormat('en-AU')
const counts = new Map(findingScores.byScore.map(([score, count]) => [score!, count!]))
const ignoreLine = 40
const line = findingScores.blockingAbove
const ignored = findingScores.byScore
  .filter(([score]) => score! <= ignoreLine)
  .reduce((sum, [, count]) => sum + count!, 0)
const followUps = findingScores.distinct - findingScores.blocking - ignored
const ignoreShare = Math.round(ignored / findingScores.distinct * 100)
const followUpShare = Math.round(followUps / findingScores.distinct * 100)
const blockShare = 100 - ignoreShare - followUpShare

/** Five-point bins: 0 to 5, 6 to 10, and so on, so the 40 and 80 lines fall on bin edges. */
const binCount = 20
/** Plot height in px. Bar heights snap to the 6px texture tile, so the dither never clips. */
const plotHeight = 540
const tile = 6
const bins = Array.from({ length: binCount }, (_, index) => {
  const low = index === 0 ? 0 : index * 5 + 1
  const high = (index + 1) * 5
  let count = 0
  for (let score = low; score <= high; score++)
    count += counts.get(score) ?? 0
  const band = high <= ignoreLine ? 'ignored' : low > line ? 'blocks' : 'followup'
  return { index, low, high, count, band }
})
const peak = Math.max(...bins.map(bin => bin.count))
const bars = bins.map(bin => ({ ...bin, height: bin.count ? Math.max(tile, Math.round(bin.count / peak * plotHeight / tile) * tile) : 0 }))
/** A score on a bin edge, as a CSS left offset across columns that sit `--gap` apart. */
function edge(score: number) {
  if (score <= 0)
    return '0%'
  if (score >= 100)
    return '100%'
  return `calc(${score / 5} * (100% + var(--gap)) / ${binCount} - var(--gap) / 2)`
}
const ticks = [0, 20, 40, 60, 80, 100].map(score => ({ score, left: edge(score) }))
const ignoreLeft = edge(ignoreLine)
const lineLeft = edge(line)

defineSlide({
  title: 'Findings by impact score',
  layout: 'center',
  chapter: 'Lessons',
  loop: 'review',
  clicks: 1,
})
</script>

<template>
  <div class="findings">
    <p v-if="!revealed" class="total deck-rise">
      <b class="deck-fig">{{ number.format(findingScores.distinct) }}</b>
      <span>distinct review findings</span>
    </p>
    <figure class="chart deck-rise" :style="{ '--plot-h': `${plotHeight}px` }">
      <div class="plot" role="img" :aria-label="`${number.format(findingScores.distinct)} distinct Review findings by impact score. ${number.format(ignored)} scored ${ignoreLine} or below and were ignored. ${number.format(followUps)} scored between ${ignoreLine + 1} and ${line} as follow-ups. ${number.format(findingScores.blocking)} scored above ${line} and required Repair.`">
        <span v-for="bar in bars" :key="bar.index" class="col">
          <span
            class="bar deck-tex deck-grow-y"
            :data-d="revealed && bar.band === 'ignored' ? 1 : revealed && bar.band === 'followup' ? 2 : undefined"
            :data-band="revealed ? bar.band : undefined"
            :style="{ 'height': `${bar.height}px`, '--i': bar.index * 4 }"
          />
        </span>
        <span v-if="revealed" class="cut-ignore deck-fade" :style="{ left: ignoreLeft }" aria-hidden="true" />
        <span v-if="revealed" class="cut deck-fade" :style="{ left: lineLeft }" aria-hidden="true" />
        <div v-if="revealed" class="zones deck-fade" aria-hidden="true">
          <span class="zone-label" data-band="ignored">
            <em>{{ ignoreShare }}%</em>
            <span><b>{{ number.format(ignored) }}</b> ignored</span>
          </span>
          <span class="zone-label" data-band="followup">
            <em>{{ followUpShare }}%</em>
            <span><b>{{ number.format(followUps) }}</b> follow-ups</span>
          </span>
          <span class="zone-label" data-band="blocks">
            <em>{{ blockShare }}%</em>
            <span><b>{{ number.format(findingScores.blocking) }}</b> require Repair</span>
          </span>
        </div>
      </div>
      <div class="ticks deck-axis" aria-hidden="true">
        <span
          v-for="tick in ticks"
          :key="tick.score"
          :data-line="tick.score === line || undefined"
          :data-ignore-line="(revealed && tick.score === ignoreLine) || undefined"
          :style="{ left: tick.left }"
        >{{ tick.score }}</span>
      </div>
      <figcaption class="caption-row">
        <DeckChip owner="factory" mono size="meta">
          v1 impact score → pulld blocks only critical ≥75% / high ≥80%
        </DeckChip>
        <span class="deck-axis">impact score</span>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.findings {
  position: relative;
  width: 100%;
}

.total {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-4);
  margin: 0;
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
  line-height: 1;
}

.total b {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat-lg);
}

.chart {
  --gap: var(--deck-s-1);
  margin: 0;
  padding-top: 210px;
}

.plot {
  position: relative;
  display: grid;
  grid-template-columns: repeat(20, minmax(0, 1fr));
  align-items: end;
  gap: var(--gap);
  height: var(--plot-h);
  border-bottom: 1px solid var(--deck-track);
}

.col {
  display: flex;
  align-items: flex-end;
  height: 100%;
}

/* Every finding is the factory's work, so every bar wears the texture.
   Ignored (0-40) is muted ░. Follow-ups (41-80) are ▒. Blocking (> 80) is solid █. */
.bar {
  display: block;
  width: 100%;
  transition: opacity 0.25s ease;
}

.bar[data-band='ignored'] {
  opacity: 0.45;
}

.cut-ignore {
  position: absolute;
  top: -210px;
  bottom: calc(var(--deck-s-2) * -1);
  border-left: 2px dashed var(--ui-border-accented);
}

/* The line a person drew. Flat amber, the one hero on the slide. */
.cut {
  position: absolute;
  top: -210px;
  bottom: calc(var(--deck-s-2) * -1);
  width: 4px;
  margin-left: -2px;
  background: var(--deck-human);
}

.zones {
  position: absolute;
  top: -210px;
  right: 0;
  left: 0;
  display: grid;
  grid-template-columns: 8fr 8fr 4fr;
}

.zone-label {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  line-height: 1;
  text-align: left;
  white-space: nowrap;
}

.zone-label[data-band='followup'],
.zone-label[data-band='blocks'] {
  padding-left: var(--deck-s-4);
}

.zone-label b {
  display: block;
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-lead);
  font-weight: 600;
}

.zone-label em {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat);
  font-style: normal;
  font-weight: var(--wght-title);
  line-height: 1;
}

.zone-label[data-band='ignored'] {
  color: var(--ui-text-dimmed);
}

.zone-label[data-band='ignored'] em,
.zone-label[data-band='ignored'] b {
  color: var(--ui-text-toned);
}

.zone-label[data-band='blocks'] {
  color: var(--deck-factory);
}

.zone-label[data-band='blocks'] b,
.zone-label[data-band='blocks'] em {
  color: inherit;
}

.ticks {
  position: relative;
  height: var(--deck-s-6);
  margin-top: var(--deck-s-3);
}

.ticks span {
  position: absolute;
  top: 0;
  translate: -50% 0;
}

.ticks span:first-child {
  translate: 0 0;
}

.ticks span:last-child {
  translate: -100% 0;
}

.ticks span[data-ignore-line] {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.ticks span[data-line] {
  color: var(--deck-human);
  font-weight: 600;
}

.caption-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
  margin-top: var(--deck-s-2);
}
</style>
