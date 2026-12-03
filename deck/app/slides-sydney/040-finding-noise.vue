<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const { findingScores } = snapshot
const number = new Intl.NumberFormat('en-AU')
const counts = new Map(findingScores.byScore.map(([score, count]) => [score!, count!]))
const line = findingScores.blockingAbove
const followUps = findingScores.distinct - findingScores.blocking
const quietShare = Math.round(followUps / findingScores.distinct * 100)
const blockedShare = Math.round(findingScores.pullRequestsBlocked / findingScores.pullRequestsReviewed * 100)

const plot = { left: 60, right: 1690, top: 70, bottom: 430 }
/** Five-point bins: 0 to 5, 6 to 10, and so on, so the 80 line falls on a bin edge. */
const binCount = 20
const step = (plot.right - plot.left) / binCount
const bins = Array.from({ length: binCount }, (_, index) => {
  const low = index === 0 ? 0 : index * 5 + 1
  const high = (index + 1) * 5
  let count = 0
  for (let score = low; score <= high; score++)
    count += counts.get(score) ?? 0
  return { index, low, high, count, blocks: low > line }
})
const peak = Math.max(...bins.map(bin => bin.count))
const bars = bins.map(bin => ({ ...bin, x: plot.left + bin.index * step + 4, height: bin.count / peak * (plot.bottom - plot.top), y: plot.bottom - bin.count / peak * (plot.bottom - plot.top) }))
const lineX = plot.left + line / 5 * step
const ticks = [0, 20, 40, 60, 80, 100].map(score => ({ score, x: plot.left + score / 5 * step }))

defineSlide({
  title: '94% of findings never block a merge',
  chapter: 'What I bought',
  loop: 'review',
  notes: `6:30 → 7:15

Recall the room's block vote from the last slide. Then point to the grey mass, then the line at 80.

Say
Review checked over three thousand PRs and raised over ten thousand findings. That's more than I can read. So every finding gets an impact score, and one line decides. I drew that line at eighty. Above it blocks the merge and goes to Repair. Everything else folds into follow-ups. Ninety-four percent of findings never block a merge. Only one PR in ten had something that did. If you take one rule home, take that one. Filtering Review noise helps, as long as the tests themselves prove something.

If asked
Scores pile up from 75 to 79, just under the line. 1,891 of the 3,148 PRs had at least one finding, and 327 had one above 80. Follow-ups can still be real fixes that wait. I sent 31 of them to Repair anyway. Impact scoring started on 29 September, so earlier findings are left out. Each finding counts once per PR, at its latest score.

Sources
data/factory/agent-2026-11-24.json. Harlan GitHub Agent Review runs. The 80 line comes from the Review contract in Harlan Agent Kit.`,
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ quietShare }}%</em> of findings never block a merge
  </DeckHeading>
  <div class="grid gap-10">
    <figure class="m-0 deck-rise">
      <svg viewBox="0 0 1700 500" class="deck-chart block w-full overflow-visible" role="img" :aria-label="`${number.format(findingScores.distinct)} distinct Review findings by impact score. ${number.format(followUps)} scored ${line} or below and became follow-ups. ${number.format(findingScores.blocking)} scored above ${line} and blocked the merge.`">
        <line :x1="plot.left" :x2="plot.right" :y1="plot.bottom" :y2="plot.bottom" class="deck-grid" />
        <rect
          v-for="bar in bars"
          :key="bar.index"
          :x="bar.x"
          :y="bar.y"
          :width="step - 8"
          :height="bar.height"
          rx="4"
          class="deck-grow-y"
          :class="bar.blocks ? 'bar-block' : 'bar-quiet'"
          :style="{ '--i': bar.index * 4 }"
        />
        <line :x1="lineX" :x2="lineX" :y1="plot.top - 40" :y2="plot.bottom + 8" class="cut deck-fade" />
        <text :x="lineX - 18" :y="plot.top - 14" text-anchor="end" class="label-quiet deck-fade">
          <tspan class="label-value">{{ number.format(followUps) }}</tspan> follow-ups
        </text>
        <text :x="lineX + 18" :y="plot.top - 14" class="label-block deck-fade">
          <tspan class="label-value">{{ number.format(findingScores.blocking) }}</tspan> block
        </text>
        <text v-for="tick in ticks" :key="tick.score" :x="tick.x" y="470" text-anchor="middle">{{ tick.score }}</text>
        <text :x="plot.right" y="500" text-anchor="end">impact score</text>
      </svg>
    </figure>
    <div class="stats deck-rise" :style="{ '--i': 3 }">
      <dl>
        <div>
          <dt class="deck-label">
            PRs reviewed
          </dt>
          <dd class="deck-num text-[52px]">
            {{ number.format(findingScores.pullRequestsReviewed) }}
          </dd>
        </div>
        <div>
          <dt class="deck-label">
            Distinct findings
          </dt>
          <dd class="deck-num text-[52px]">
            {{ number.format(findingScores.distinct) }}
          </dd>
        </div>
        <div>
          <dt class="deck-label">
            Blocked PRs
          </dt>
          <dd class="deck-num text-[52px] text-[var(--deck-factory)]">
            {{ blockedShare }}%
          </dd>
        </div>
        <div>
          <dt class="deck-label">
            Sent to Repair
          </dt>
          <dd class="deck-num text-[52px] text-[var(--deck-human)]">
            {{ findingScores.followUpsChosenForRepair }}
          </dd>
        </div>
      </dl>
      <p class="rule deck-panel">
        <strong>One line through the noise.</strong>
        Above {{ line }} goes to Repair. The rest folds into follow-ups.
      </p>
    </div>
    <p class="deck-source -mt-4 deck-rise" :style="{ '--i': 4 }">
      Review runs, 29 Sep to 23 Nov 2026 · five-point bins · each finding counted once per PR, at its latest score
    </p>
  </div>
</template>

<style scoped>
.bar-quiet {
  fill: var(--ui-color-neutral-600);
}

.bar-block {
  fill: var(--deck-factory);
}

.cut {
  stroke: var(--deck-human);
  stroke-dasharray: 8 8;
  stroke-width: 3;
}

.deck-chart .label-quiet,
.deck-chart .label-block {
  font-family: var(--font-sans);
  font-size: 30px;
}

.deck-chart .label-quiet {
  fill: var(--ui-text-toned);
}

.deck-chart .label-block {
  fill: var(--deck-factory);
}

.deck-chart .label-value {
  font-family: var(--font-mono);
  font-size: 40px;
  font-weight: 600;
}

.stats {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  align-items: center;
  gap: 56px;
}

.stats dl {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
}

.stats dd {
  margin-top: 8px;
}

.rule {
  padding: 26px 32px;
  border-color: color-mix(in oklab, var(--deck-human) 45%, var(--ui-border));
  color: var(--ui-text-toned);
  font-size: 30px;
  line-height: 1.3;
}

.rule strong {
  display: block;
  color: var(--deck-human);
  font-size: 34px;
}
</style>
