<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

/**
 * 2-click scoring & gates slide (placed right between Review and Merge):
 * - Click 0: dead-simple single threshold — Score > 80 -> ready to merge (amber gate at 80).
 * - Click 1: shows classic RICE with R (Reach) greyed out as unused, and I / C / E
 *   lit up with their square-cell meters and hard stops.
 */
const click = useDeckClickCount()
const showGates = computed(() => click.value >= 1)

interface RiceRow {
  key: 'R' | 'I' | 'C' | 'E'
  name: string
  alias?: string
  unused?: boolean
  value: number
  max: number
  score: string
  stop: string
  stopOwner: Owner
}

const rice: RiceRow[] = [
  { key: 'R', name: 'Reach', unused: true, value: 0, max: 5, score: '—', stop: 'not used', stopOwner: 'neutral' },
  { key: 'I', name: 'Impact', alias: 'Worth', value: 4, max: 5, score: '4 / 5', stop: '0 → reject', stopOwner: 'neutral' },
  { key: 'C', name: 'Confidence', value: 96, max: 100, score: '96%', stop: '< 80 → wait', stopOwner: 'neutral' },
  { key: 'E', name: 'Effort', alias: 'Ease', value: 4, max: 5, score: '4 / 5', stop: '≤ 2 → human', stopOwner: 'human' },
]

defineSlide({
  title: 'Scoring issues / PRs',
  chapter: 'Lessons',
  loop: 'factory',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    Scoring issues / PRs
  </DeckHeading>

  <div class="scoring">
    <!-- Click 0: One score, one threshold (> 80 -> merge) -->
    <section class="hero-gate deck-rise" aria-label="Single merge score gate: score 84 exceeds the 80 threshold, so the PR is ready to merge">
      <div class="top-readout">
        <div class="score-fig">
          <span class="deck-eyebrow">PR score</span>
          <b class="big deck-fig">84</b>
        </div>

        <DeckChip owner="factory" mono size="small">
          &gt; 80 → ready to merge
        </DeckChip>
      </div>

      <div class="meter-wrap">
        <div class="meter" role="img" aria-label="Score 84 out of 100 crossing the 80 merge threshold">
          <span
            v-for="n in 20"
            :key="n"
            class="cell"
            :class="n <= 16 ? 'below' : n === 17 ? 'above deck-tex' : 'empty'"
            :data-d="n === 17 ? 3 : undefined"
          />
          <span class="cut" aria-hidden="true" />
        </div>

        <div class="scale" aria-hidden="true">
          <span>0</span>
          <span class="cut-label">80 · merge gate</span>
          <span>100</span>
        </div>
      </div>
    </section>

    <!-- Click 1: RICE with Reach greyed out, I/C/E active with gates -->
    <ol
      v-if="showGates"
      class="gates deck-rise"
      aria-label="Based on RICE: Reach is greyed out and unused; Impact (Worth) 4 of 5 (0 rejects), Confidence 96 percent (under 80 waits), and Effort (Ease) 4 of 5 (2 or below routes to a human)"
    >
      <li
        v-for="(row, index) in rice"
        :key="row.key"
        class="gate deck-rise"
        :data-unused="row.unused || undefined"
        :style="{ '--i': index * 0.1 }"
      >
        <span class="g-key deck-fig">{{ row.key }}</span>
        <span class="g-title">
          <strong class="g-name">{{ row.name }}</strong>
          <code v-if="row.alias" class="g-alias">{{ row.alias }}</code>
        </span>
        <DeckCellBar :value="row.value" :max="row.max" :cells="5" :owner="row.unused ? 'neutral' : 'factory'" :label="`${row.name}: ${row.score}`" />
        <code class="g-score">{{ row.score }}</code>
        <DeckChip :owner="row.stopOwner" mono size="meta">
          {{ row.stop }}
        </DeckChip>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.scoring {
  display: grid;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-4);
}

.hero-gate {
  display: grid;
  gap: var(--deck-s-4);
}

.top-readout {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--deck-s-6);
}

.score-fig {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-5);
}

.big {
  color: var(--deck-factory);
  font-size: var(--deck-fs-stat-lg);
  line-height: 0.9;
}

.meter-wrap {
  display: grid;
  gap: var(--deck-s-3);
}

.meter {
  position: relative;
  display: grid;
  grid-template-columns: repeat(20, minmax(0, 1fr));
  gap: 8px;
  height: 48px;
}

.cell {
  position: relative;
  display: block;
}

.cell.below {
  background: color-mix(in oklab, var(--ui-text-toned) 34%, transparent);
}

.cell.above {
  background: var(--deck-factory);
}

.cell.empty::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}

/* Flat amber human gate line right at 80 (16 of 20 cells). */
.cut {
  position: absolute;
  top: -10px;
  bottom: -10px;
  left: calc(80% - 2px);
  width: 4px;
  background: var(--deck-human);
}

.scale {
  position: relative;
  display: flex;
  justify-content: space-between;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  font-variant-numeric: tabular-nums;
}

.cut-label {
  position: absolute;
  left: 80%;
  color: var(--deck-human);
  font-weight: 700;
  translate: -50% 0;
  white-space: nowrap;
}

/* Click 1: RICE with R greyed out */
.gates {
  display: grid;
  border-top: 1px solid var(--ui-border-accented);
}

.gate {
  display: grid;
  grid-template-columns: 56px 290px minmax(0, 1fr) 104px 230px;
  align-items: center;
  gap: var(--deck-s-5);
  padding: var(--deck-s-3) 0;
  border-bottom: 1px solid var(--ui-border);
  --cell-h: 24px;
  --cell-gap: 6px;
}

.gate[data-unused] {
  opacity: 0.28;
}

.gate[data-unused] .g-key,
.gate[data-unused] .g-name {
  text-decoration: line-through;
}

.g-key {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-card);
  line-height: 1;
}

.g-title {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
  white-space: nowrap;
}

.g-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.g-alias {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.g-score {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 600;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.gate :deep(.chip) {
  justify-self: end;
}
</style>
