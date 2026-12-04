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
const line = findingScores.blockingAbove
const followUps = findingScores.distinct - findingScores.blocking
const quietShare = Math.round(followUps / findingScores.distinct * 100)
const blockShare = 100 - quietShare

/** Five-point bins: 0 to 5, 6 to 10, and so on, so the 80 line falls on a bin edge. */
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
  return { index, low, high, count, blocks: low > line }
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
const lineLeft = edge(line)

defineSlide({
  title: 'Findings by impact score',
  layout: 'center',
  chapter: 'What went wrong',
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
      <div class="plot" role="img" :aria-label="`${number.format(findingScores.distinct)} distinct Review findings by impact score. ${number.format(followUps)} scored ${line} or below and became follow-ups. ${number.format(findingScores.blocking)} scored above ${line} and blocked the merge.`">
        <span v-for="bar in bars" :key="bar.index" class="col">
          <span
            class="bar deck-tex deck-grow-y"
            :data-d="revealed && !bar.blocks ? 1 : undefined"
            :data-blocks="(revealed && bar.blocks) || undefined"
            :style="{ 'height': `${bar.height}px`, '--i': bar.index * 4 }"
          />
        </span>
        <span v-if="revealed" class="cut deck-fade" :style="{ left: lineLeft }" aria-hidden="true">
          <span class="cut-label" data-side="quiet"><em>{{ quietShare }}%</em><span><b>{{ number.format(followUps) }}</b> low impact bugs</span></span>
          <span class="cut-label" data-side="block"><em>{{ blockShare }}%</em><span><b>{{ number.format(findingScores.blocking) }}</b> high impact bugs</span></span>
        </span>
      </div>
      <div class="ticks deck-axis" aria-hidden="true">
        <span v-for="tick in ticks" :key="tick.score" :data-line="tick.score === line || undefined" :style="{ left: tick.left }">{{ tick.score }}</span>
      </div>
      <figcaption class="deck-axis text-right">
        impact score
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
   Folded findings are ░. Blocking findings are solid █. */
.bar {
  display: block;
  width: 100%;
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

.cut-label {
  position: absolute;
  top: 0;
  display: grid;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  line-height: 1;
  white-space: nowrap;
}

.cut-label b {
  display: block;
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-lead);
  font-weight: 600;
}

.cut-label em {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat);
  font-style: normal;
  font-weight: var(--wght-title);
  line-height: 1;
}

.cut-label[data-side='quiet'] {
  right: var(--deck-s-4);
  justify-items: end;
  text-align: right;
}

.cut-label[data-side='block'] {
  left: var(--deck-s-4);
  justify-items: start;
  text-align: left;
  color: var(--deck-factory);
}

.cut-label[data-side='block'] b,
.cut-label[data-side='block'] em {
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

.ticks span[data-line] {
  color: var(--deck-human);
  font-weight: 600;
}
</style>
