<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import attention from '../../../data/github/attention-2026-12-02.json'
import merges from '../../../data/github/merges-2026-12-02.json'

const click = useDeckClickCount()

/**
 * Four numbers I tried, and why none of them is the answer on its own.
 * - Merges: 2025 monthly average against September to November 2026 (merges-2026-12-02.json).
 *   In 2025 I pushed straight to main, so 2025 undercounts.
 * - PRs under my name, September to November 2026 (attention-2026-12-02.json). The factory opened
 *   pull requests as harlan-zw until September 2026.
 * - Distinct Review findings (agent-2026-11-30.json): 93% scored 80 or below and never blocked a merge.
 * - CI: Hogwild's 131,124 job minutes priced at GitHub-hosted rates (dashboard, 2 December 2026).
 *   I paid for the hardware, not those minutes.
 */
const number = new Intl.NumberFormat('en-AU')
const year2025 = merges.months.find(month => month.month === '2025')!.merged
const running = merges.months.filter(month => ['2026-09', '2026-10', '2026-11'].includes(month.month))
const perMonth = Math.round(running.reduce((total, month) => total + month.merged, 0) / running.length)
const mine = attention.periods.find(period => period.period === 'factory')!.pr.byAuthor.mine
const { findingScores } = snapshot
const quietShare = Math.round((findingScores.distinct - findingScores.blocking) / findingScores.distinct * 100)
const hostedUsd = 949

const catches = [
  { figure: `${year2025} → ${number.format(perMonth)}`, claim: 'merges a month', catch: 'In 2025 I pushed straight to main' },
  { figure: number.format(mine), claim: 'PRs by me since September', catch: 'The factory used my account until September' },
  { figure: number.format(findingScores.distinct), claim: 'review findings', catch: `${quietShare}% never blocked a merge` },
  { figure: `$${hostedUsd}`, claim: 'of CI saved', catch: 'At hosted prices. I paid for the hardware instead.' },
]

defineSlide({
  title: 'Every number had a catch',
  chapter: 'Spare',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    {{ click >= 1 ? 'Every number had a catch' : 'Look at these numbers' }}
  </DeckHeading>
  <ol class="catches">
    <li v-for="(item, index) in catches" :key="item.claim" class="row deck-rise" :style="{ '--i': index }">
      <p class="measure">
        <b class="deck-fig">{{ item.figure }}</b>
        <span>{{ item.claim }}</span>
      </p>
      <DeckFlowLink v-if="click >= 1" class="deck-fade" />
      <p v-if="click >= 1" class="catch deck-panel deck-rise" data-owner="human" :style="{ '--i': index * 0.4 }">
        <DeckOwnerMark owner="human" :size="28" />
        {{ item.catch }}
      </p>
    </li>
  </ol>
</template>

<style scoped>
.catches {
  display: grid;
  gap: var(--deck-s-5);
  margin-top: var(--deck-s-6);
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-5);
}

.measure {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  white-space: nowrap;
}

.measure b {
  color: var(--deck-factory);
  font-size: var(--deck-fs-stat);
  line-height: 1;
}

.measure span {
  max-width: 12em;
  white-space: normal;
  color: var(--ui-text-toned);
  line-height: 1.15;
  font-size: var(--deck-fs-body);
}

/* The catch is my reading of the number, so it carries my colour. */
.catch {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  padding: var(--deck-s-4) var(--deck-s-5);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  line-height: 1.2;
}
</style>
