<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'
import speed from '../../../data/factory/speed-2026-11-23.json'
import sample from '../../../data/factory/sydney-time-sample.json'

// Money: the share of factory quota that checks work so I read less.
const byRole = new Map(snapshot.payback.roles.map(role => [role.role, role]))
const gateShare = Math.round((byRole.get('adversarial_review')!.estimatedUsd + byRole.get('review_fix')!.estimatedUsd) / snapshot.payback.estimatedUsd * 100)

// Speed: how long a PR waits when I merge it, against the factory merging its own.
const hours = (minutes: number) => Math.round(minutes / 6) / 10
const myWait = hours(speed.groups.humanOne.p50Minutes)
const factoryWait = speed.groups.autoMerged.p50Minutes

// Attention: PR prep I did not do, from the same sample as the time slide.
const sampleSize = sample.groups.reduce((total, group) => total + group.count, 0)
function prepHours(bound: 'minMinutes' | 'maxMinutes') {
  const minutes = sample.groups.reduce((total, group) => total + group.count * group[bound], 0)
  return Math.round(minutes / sampleSize * snapshot.pullRequests.merged / 60 / 5) * 5
}

const terms = [
  { owner: 'factory', word: 'Money', value: gateShare, unit: '%', detail: 'of factory quota checks work, so I read less' },
  { owner: 'human', word: 'Speed', value: myWait, unit: 'h', detail: `median wait for a PR I merge. The factory's own: ${factoryWait} min` },
  { owner: 'human', word: 'Attention', value: `${prepHours('minMinutes')}–${prepHours('maxMinutes')}`, unit: 'h', detail: `of PR prep I didn't do, across ${snapshot.pullRequests.merged} merges` },
] as const

defineSlide({
  title: 'Money and speed for attention',
  layout: 'hero',
  chapter: 'The question',
  notes: `1:55 → 2:20

Read it as an equation, left to right. Money and speed go in; attention comes out.

Say
Here's my trade. I spend money: most of my quota goes on checking work, so I read less of it. I spend speed: a PR waits about eight hours for me, where the factory merges its own in minutes. And I get attention back: somewhere between eighty-five and a hundred and eighty hours of PR prep I didn't do. The rest of this talk is whether that trade was worth it.

If asked
Money is the 17 to 24 November Payback window, share of quota at API list price; I pay flat plans. Speed is public factory PRs, 15 August to 23 November, open to merge. Attention is the estimate from the thirty-PR sample on the time slide.

Sources
data/factory/agent-2026-11-24.json, data/factory/speed-2026-11-23.json, data/factory/sydney-time-sample.json. EVIDENCE.md E21.`,
})
</script>

<template>
  <div class="trade">
    <template v-for="(term, index) in terms" :key="term.word">
      <span v-if="index" class="op deck-fade" :style="{ '--i': index }" aria-hidden="true">{{ index === 1 ? '+' : '→' }}</span>
      <div class="term deck-rise" :data-owner="term.owner" :style="{ '--i': index }">
        <span class="word">
          <span class="swatch" :class="term.owner === 'factory' ? 'deck-tex' : ''" :data-d="term.owner === 'factory' ? 2 : undefined" aria-hidden="true" />
          {{ term.word }}
        </span>
        <DeckStat size="lg" :value="term.value" :unit="term.unit" :owner="term.owner">
          {{ term.detail }}
        </DeckStat>
      </div>
    </template>
  </div>
  <p class="deck-source deck-rise" :style="{ '--i': 4 }">
    Money: share of quota, 17 to 24 Nov · Speed: public factory PRs, open to merge, 15 Aug to 23 Nov · Attention: estimate from 30 sampled PRs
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

.swatch {
  flex: none;
  width: 48px;
  height: 48px;
}

.term[data-owner='human'] .swatch {
  background: var(--tone);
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
