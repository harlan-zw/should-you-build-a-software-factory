<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import speed from '../../../data/factory/speed-2026-11-29.json'
import sample from '../../../data/factory/sydney-time-sample.json'

// Money: the share of list-price spend that checks work so I read less.
const byRole = new Map(snapshot.payback.roles.map(role => [role.role, role]))
const gateShare = Math.round((byRole.get('adversarial_review')!.estimatedUsd + byRole.get('review_fix')!.estimatedUsd) / snapshot.payback.estimatedUsd * 100)

// Speed: every gate a PR passes slows shipping. Median minutes from open to merge.
function duration(minutes: number) {
  return minutes < 120 ? `${minutes} min` : `${Math.round(minutes / 6) / 10} h`
}
const gates = [
  { label: 'Factory merges it', owner: 'factory', minutes: speed.groups.autoMerged.p50Minutes },
  { label: 'I merge it, one commit', owner: 'human', minutes: speed.groups.humanOne.p50Minutes },
  { label: 'I merge it after Repair or rework', owner: 'human', minutes: speed.groups.humanRepaired.p50Minutes },
] as const
// Log scale, so minutes and a day share one row of cells.
const slowest = Math.max(...gates.map(gate => gate.minutes))
const logShare = (minutes: number) => Math.log10(minutes + 1) / Math.log10(slowest + 1) * 100

// Attention: PR prep I did not do, from the same sample as the time slide.
const sampleSize = sample.groups.reduce((total, group) => total + group.count, 0)
function prepHours(bound: 'minMinutes' | 'maxMinutes') {
  const minutes = sample.groups.reduce((total, group) => total + group.count * group[bound], 0)
  return Math.round(minutes / sampleSize * snapshot.pullRequests.merged / 60 / 5) * 5
}

// Money total for the 17 to 29 Nov Payback window, at API list price. I pay flat plans.
const windowUsd = Math.round(snapshot.payback.estimatedUsd)

const terms = [
  { owner: 'factory', arrow: '↑', word: 'Money', value: gateShare, unit: '%', detail: `of list-price spend checks work, so I read less. US$${windowUsd.toLocaleString('en')} at list price, 17 to 29 Nov; I pay flat plans` },
  { owner: 'human', arrow: '↓', word: 'Speed', value: null, unit: '', detail: '' },
  { owner: 'human', arrow: '↓', word: 'Attention', value: `${prepHours('minMinutes')}–${prepHours('maxMinutes')}`, unit: 'h', detail: `of PR prep I didn't do, across ${snapshot.pullRequests.merged} merges` },
] as const

defineSlide({
  title: 'Money and speed for attention',
  layout: 'hero',
  chapter: 'Moving the money',
  notes: `13:45 → 14:40

The payoff, and the opening equation with numbers in it. Money goes up and speed goes down so that attention goes down. Read it left to right.

Say
Here's my whole ledger. I spend money: about fifteen hundred dollars in thirteen days at list price, and most of that spend goes on checking work, so I read less of it. I spend speed: every gate slows a fix down. The factory merges its own in minutes. A one-commit PR I merge waits about eight hours. After Repair or rework, nearly a day. And I get attention back: somewhere between eighty-five and a hundred and eighty-five hours of PR prep I didn't do. That's the ledger. So should you build one?

If asked
Money is the 17 to 29 November Payback window, as a share of list-price spend. API list price; I pay flat plans. Speed is public factory PRs, 15 August to 29 November, median open to merge. The middle row is the 221 one-commit PRs I merged (7.8 hours). All 314 PRs I merged have a median of 11.1 hours. The last row is the 93 I merged after two or more commits (21.7 hours). More Repair rounds also means bigger changes, so the last step is not all Review's cost. The weekly median shows no clear trend over time, so do not say it got slower over the months. Attention is the estimate from the thirty-PR sample on the time slide.

Sources
data/factory/agent-2026-11-30.json, data/factory/speed-2026-11-29.json, data/factory/sydney-time-sample.json. EVIDENCE.md E21 and E22.`,
})
</script>

<template>
  <div class="trade">
    <template v-for="(term, index) in terms" :key="term.word">
      <span v-if="index" class="op deck-fade" :style="{ '--i': index }" aria-hidden="true">{{ index === 1 ? '+' : '→' }}</span>
      <div class="term deck-rise" :data-owner="term.owner" :style="{ '--i': index }">
        <span class="word">
          <span class="term-arrow" aria-hidden="true">{{ term.arrow }}</span>
          {{ term.word }}
        </span>
        <ol v-if="term.word === 'Speed'" class="gates">
          <li v-for="gate in gates" :key="gate.label">
            <span class="gate-label">{{ gate.label }}</span>
            <DeckCellBar :value="logShare(gate.minutes)" :max="100" :cells="14" :owner="gate.owner" :label="`${gate.label}: ${duration(gate.minutes)}`" />
            <b class="gate-value">{{ duration(gate.minutes) }}</b>
          </li>
          <li class="deck-label">
            Median wait from PR open to merge. Log scale
          </li>
        </ol>
        <DeckStat v-else size="lg" :value="term.value!" :unit="term.unit" :owner="term.owner">
          {{ term.detail }}
        </DeckStat>
      </div>
    </template>
  </div>
  <p class="deck-source deck-rise" :style="{ '--i': 4 }">
    Money: share of list-price spend, 17 to 29 Nov · Speed: public factory PRs, open to merge, 15 Aug to 29 Nov · Attention: estimate from 30 sampled PRs
  </p>
</template>

<style scoped>
.trade {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: start;
  gap: var(--deck-s-6);
}

.term {
  display: grid;
  gap: var(--deck-s-5);
}

.word {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.term[data-owner='human'] .word {
  color: var(--tone);
}

/* The same arrows as the opening equation, so the ledger reads as that equation filled in. */
.term-arrow {
  color: var(--tone);
  font-family: var(--font-mono);
  font-weight: 400;
}

.swatch {
  flex: none;
  width: 48px;
  height: 48px;
}

.term[data-owner='human'] .swatch {
  background: var(--tone);
}

.gates {
  display: grid;
  gap: var(--deck-s-4);
}

.gates li:not(.deck-label) {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-1) var(--deck-s-3);
  --cell-h: 22px;
  --cell-gap: 4px;
}

.gate-label {
  grid-column: 1 / -1;
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-small);
}

.gate-value {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}

.op {
  padding-top: 4px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  line-height: 1;
}

.deck-source {
  margin-top: var(--deck-s-8);
}
</style>
