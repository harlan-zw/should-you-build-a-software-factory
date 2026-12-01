<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import speed from '../../../data/factory/speed-2026-11-29.json'
import sample from '../../../data/factory/sydney-time-sample.json'

const number = new Intl.NumberFormat('en-AU')

// Paid: the share of list-price spend that checks work. Review plus Repair, 17 to 29 Nov.
const byRole = new Map(snapshot.payback.roles.map(role => [role.role, role]))
const checkShare = Math.round((byRole.get('adversarial_review')!.estimatedUsd + byRole.get('review_fix')!.estimatedUsd) / snapshot.payback.estimatedUsd * 100)
const windowUsd = Math.round(snapshot.payback.estimatedUsd)

// Got, attention: PR prep I did not do, from the thirty-PR sample (the spare time slide shows it).
const sampleSize = sample.groups.reduce((total, group) => total + group.count, 0)
function prepHours(bound: 'minMinutes' | 'maxMinutes') {
  const minutes = sample.groups.reduce((total, group) => total + group.count * group[bound], 0)
  return Math.round(minutes / sampleSize * snapshot.pullRequests.merged / 60 / 5) * 5
}

const got = [
  { owner: 'factory', word: 'Shipped', value: number.format(snapshot.pullRequests.merged), unit: '', detail: 'merges since 15 Aug' },
  { owner: 'factory', word: 'Confidence', value: number.format(snapshot.findingScores.pullRequestsReviewed), unit: '', detail: `PRs reviewed, ${number.format(snapshot.findingScores.blocking)} blocking findings caught` },
  { owner: 'human', word: 'Attention back', value: `${prepHours('minMinutes')}–${prepHours('maxMinutes')}`, unit: 'h', detail: 'of PR prep I didn\'t do' },
] as const

// The catch: median wait from PR open to merge. Log scale, so minutes and hours share one row of cells.
function duration(minutes: number) {
  return minutes < 120 ? `${minutes} min` : `${Math.round(minutes / 6) / 10} h`
}
const waits = [
  { label: 'The factory merges it', owner: 'factory', minutes: speed.groups.autoMerged.p50Minutes },
  { label: 'I merge it, one commit', owner: 'human', minutes: speed.groups.humanOne.p50Minutes },
] as const
const slowest = Math.max(...waits.map(wait => wait.minutes))
const logShare = (minutes: number) => Math.log10(minutes + 1) / Math.log10(slowest + 1) * 100

defineSlide({
  title: 'The trade I made',
  chapter: 'So what',
  notes: `6:50 → 7:30

The ledger. Read it top to bottom: what I paid, what I got, then the catch. Don't read every label.

Say
Here's the trade I made. I paid about fifteen hundred US dollars in thirteen days at list price, and eighty-six percent of that goes on checking work. I got five hundred and forty-seven merges, and Review caught seven hundred and eighty-five blocking findings. And attention back: eighty-five to a hundred and eighty-five hours of PR prep I didn't do.

The catch: when the factory merges its own PR, it waits about seven minutes. A one-commit PR I merge waits about eight hours.

If asked
Money is the 17 to 29 November Payback window: US$1,480 at API list price, and Review plus Repair take 86% of it. I pay flat plans. Merges are Journal merges, 15 August to 29 November. PRs reviewed and blocking findings count from 29 September, when impact scoring started, once per PR; Review checks PRs from every author. Attention: I sampled thirty merged PRs evenly through the first 509 merges, up to 19 November, from dependency refreshes to a duplicate robots tag fix across runtimes. I estimated the time to find the change, make it, check it and open the PR, then applied that mix to all 547 merges. It leaves out CI wait, human review, the merge decision and work after opening. At an illustrative A$100 per hour, that is A$8.5k to A$18.5k. The spare time slide shows the sample. Speed is public factory PRs, 15 August to 29 November, median open to merge: 44 the factory merged (7 minutes) and 221 one-commit PRs I merged (7.8 hours). All 314 PRs I merged have a median of 11.1 hours, and the 93 with two or more commits 21.7 hours. The weekly median shows no clear trend over time, so do not say it got slower over the months.

Sources
data/factory/agent-2026-11-30.json, data/factory/speed-2026-11-29.json, data/factory/sydney-time-sample.json. EVIDENCE.md E21 and E22.`,
})
</script>

<template>
  <DeckHeading size="md">
    The trade I made
  </DeckHeading>
  <div class="ledger">
    <section class="side-group deck-rise">
      <span class="side">Paid</span>
      <div class="term" data-owner="factory">
        <span class="word"><span class="arrow" aria-hidden="true">↑</span> Money</span>
        <DeckStat size="md" :value="checkShare" unit="%" owner="factory">
          of US${{ number.format(windowUsd) }} goes on checking, 17 to 29 Nov
        </DeckStat>
      </div>
    </section>
    <section class="side-group got deck-rise" :style="{ '--i': 1 }">
      <span class="side">Got</span>
      <div class="terms">
        <div v-for="term in got" :key="term.word" class="term" :data-owner="term.owner">
          <span class="word"><span class="arrow" aria-hidden="true">↑</span> {{ term.word }}</span>
          <DeckStat size="md" :value="term.value" :unit="term.unit" :owner="term.owner">
            {{ term.detail }}
          </DeckStat>
        </div>
      </div>
    </section>
    <section class="catch deck-rise" :style="{ '--i': 2 }" data-owner="human">
      <span class="side">The catch</span>
      <div class="term">
        <span class="word"><span class="arrow" aria-hidden="true">↓</span> Speed: each PR I merge waits longer</span>
        <ol class="waits">
          <li v-for="wait in waits" :key="wait.label">
            <span class="wait-label">{{ wait.label }}</span>
            <DeckCellBar :value="logShare(wait.minutes)" :max="100" :cells="24" :owner="wait.owner" :label="`${wait.label}: ${duration(wait.minutes)}`" />
            <b class="wait-value">{{ duration(wait.minutes) }}</b>
          </li>
        </ol>
      </div>
    </section>
  </div>
  <p class="deck-source deck-rise" :style="{ '--i': 3 }">
    Money: API list price, I pay flat plans · Reviewed: from 29 Sep · Attention: 30-PR sample · Speed: median open to merge, public PRs
  </p>
</template>

<style scoped>
.ledger {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 3fr);
  gap: var(--deck-s-6);
}

.side-group {
  display: grid;
  gap: var(--deck-s-4);
  align-content: start;
}

/* Paid and Got sit side by side, split by one rule. */
.got {
  padding-left: var(--deck-s-6);
  border-left: 1px solid var(--ui-border);
}

.catch {
  grid-column: 1 / -1;
  display: grid;
  gap: var(--deck-s-4);
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

.side {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  line-height: 1;
}

.terms {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-5);
}

.term {
  display: grid;
  gap: var(--deck-s-3);
  align-content: start;
}

.word {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.term[data-owner='human'] .word,
.catch .word {
  color: var(--tone);
}

/* Arrows say which way each quantity moves. */
.arrow {
  color: var(--tone);
  font-family: var(--font-mono);
  font-weight: 400;
}

.waits {
  display: grid;
  gap: var(--deck-s-2);
  max-width: 1280px;
}

.waits li {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr) 160px;
  align-items: center;
  gap: var(--deck-s-4);
  --cell-h: 22px;
  --cell-gap: 4px;
}

.wait-label {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-small);
}

.wait-value {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: 700;
  line-height: 1;
  text-align: right;
  white-space: nowrap;
}

.deck-source {
  margin-top: var(--deck-s-5);
}
</style>
