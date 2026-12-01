<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const { findingScores } = snapshot
const number = new Intl.NumberFormat('en-AU')
const counts = new Map(findingScores.byScore.map(([score, count]) => [score!, count!]))
const line = findingScores.blockingAbove
const followUps = findingScores.distinct - findingScores.blocking
const quietShare = Math.round(followUps / findingScores.distinct * 100)
const blockedShare = Math.round(findingScores.pullRequestsBlocked / findingScores.pullRequestsReviewed * 100)

/** Five-point bins: 0 to 5, 6 to 10, and so on, so the 80 line falls on a bin edge. */
const binCount = 20
/** Plot height in px. Bar heights snap to the 6px texture tile, so the dither never clips. */
const plotHeight = 360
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
  title: '93% of findings never block a merge',
  chapter: 'Learnings',
  loop: 'review',
  notes: `10:40 → 11:20

Proof for learning three. It pays off the room's block or fold vote from the Review comment slide. Recall the result, then point to the grey mass, then the line at 80.

Say
Earlier you voted: block it, or fold it? [Say how the room split.] Here's how my factory decides. Review raised over eleven thousand findings. More than I can read. So every finding gets an impact score, and I drew one line at eighty. Above it blocks the merge and goes to Repair. Everything else folds into follow-ups. Ninety-three percent never block. Only about one PR in nine had something that did.

The line handles the noise. The tests have to handle the rest.

If asked
Scores pile up from 75 to 79, just under the line. 2,099 of the 3,415 PRs had at least one finding, and 378 had one above 80. Follow-ups can still be real fixes that wait. I sent 31 of them to Repair anyway. Impact scoring started on 29 September, so earlier findings are left out. Each finding counts once per PR, at its latest score. Review checks PRs from every author, not only the factory's. The 2,921 on the "547 confirmed merges" slide is a different count: blocking findings, counted again on each Review run, since 15 August.

Sources
data/factory/agent-2026-11-30.json and EVIDENCE.md E22. Harlan GitHub Agent Review runs. The 80 line comes from the Review contract in Harlan Agent Kit.`,
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ quietShare }}%</em> of findings never block a merge
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-6)]">
    <figure class="chart deck-rise" :style="{ '--plot-h': `${plotHeight}px` }">
      <div class="plot" role="img" :aria-label="`${number.format(findingScores.distinct)} distinct Review findings by impact score. ${number.format(followUps)} scored ${line} or below and became follow-ups. ${number.format(findingScores.blocking)} scored above ${line} and blocked the merge.`">
        <span v-for="bar in bars" :key="bar.index" class="col">
          <span
            class="bar deck-tex deck-grow-y"
            :data-d="bar.blocks ? undefined : 1"
            :data-blocks="bar.blocks || undefined"
            :style="{ 'height': `${bar.height}px`, '--i': bar.index * 4 }"
          />
        </span>
        <span class="cut deck-fade" :style="{ left: lineLeft }" aria-hidden="true">
          <span class="cut-label" data-side="quiet"><b>{{ number.format(followUps) }}</b> follow-ups</span>
          <span class="cut-label" data-side="block"><b>{{ number.format(findingScores.blocking) }}</b> block</span>
        </span>
      </div>
      <div class="ticks deck-axis" aria-hidden="true">
        <span v-for="tick in ticks" :key="tick.score" :data-line="tick.score === line || undefined" :style="{ left: tick.left }">{{ tick.score }}</span>
      </div>
      <figcaption class="deck-axis text-right">
        impact score
      </figcaption>
    </figure>
    <div class="stats deck-rise" :style="{ '--i': 3 }">
      <div class="figures">
        <DeckStat size="sm" label="PRs reviewed, all authors" :value="number.format(findingScores.pullRequestsReviewed)" />
        <DeckStat size="sm" label="Distinct findings, scored" :value="number.format(findingScores.distinct)" />
        <DeckStat size="sm" label="Blocked PRs" :value="blockedShare" unit="%" />
        <DeckStat size="sm" label="Follow-ups I sent to Repair" :value="findingScores.followUpsChosenForRepair" class="chosen" />
      </div>
      <div class="rule">
        <DeckOwnerMark owner="human" :size="32" />
        <p>
          <strong>One line through the noise.</strong>
          Above {{ line }} goes to Repair. The rest folds into follow-ups.
        </p>
      </div>
    </div>
    <p class="deck-source deck-rise" :style="{ '--i': 4 }">
      Review runs, 29 Sep to 29 Nov 2026 · five-point bins · each finding counted once per PR, at its latest score
    </p>
  </div>
</template>

<style scoped>
.chart {
  --gap: var(--deck-s-1);
  margin: 0;
  padding-top: var(--deck-s-8);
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
  top: calc(var(--deck-s-8) * -1);
  bottom: calc(var(--deck-s-2) * -1);
  width: 4px;
  margin-left: -2px;
  background: var(--deck-human);
}

.cut-label {
  position: absolute;
  top: 0;
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  line-height: 1;
  white-space: nowrap;
}

.cut-label b {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-lead);
  font-weight: 600;
}

.cut-label[data-side='quiet'] {
  right: var(--deck-s-4);
}

.cut-label[data-side='block'] {
  left: var(--deck-s-4);
  color: var(--deck-factory);
}

.cut-label[data-side='block'] b {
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

.stats {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-7);
}

.figures {
  display: grid;
  grid-template-columns: repeat(4, max-content);
  align-items: end;
  gap: var(--deck-s-6);
}

/* Labels name their scope, so they wrap to two balanced lines and the figures share one baseline. */
.figures :deep(.deck-eyebrow) {
  max-width: 12em;
  text-wrap: balance;
}

/* A person chose these 31, so the figure is amber. */
.chosen :deep(.deck-fig) {
  color: var(--deck-human);
}

.rule {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--deck-s-4);
  padding-left: var(--deck-s-6);
  border-left: 1px solid var(--ui-border);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-small);
  line-height: 1.3;
}

.rule strong {
  display: block;
  margin-bottom: var(--deck-s-1);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1.12;
}
</style>
