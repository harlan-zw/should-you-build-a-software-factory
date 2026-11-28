<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const { payback, findingScores, mergedBySource } = snapshot
const byRole = new Map(payback.roles.map(role => [role.role, role]))
const review = byRole.get('adversarial_review')!
const repair = byRole.get('review_fix')!
const issueWork = byRole.get('issue_work')!

const gateShare = Math.round((review.estimatedUsd + repair.estimatedUsd) / payback.estimatedUsd * 100)
const recoverShare = Math.round((payback.routinesEstimatedUsd + issueWork.estimatedUsd) / payback.estimatedUsd * 100)
const quietFindings = Math.round((findingScores.distinct - findingScores.blocking) / findingScores.distinct * 100)

const liveSources = new Set(['daily-checkin', 'ci-review', 'sentry-checkin'])
const liveFixes = mergedBySource.filter(item => liveSources.has(item.source)).reduce((sum, item) => sum + item.merged, 0)

const gatePoints = [
  { icon: 'i-lucide-clock', title: 'Slower merges', detail: 'Every PR waits on Review and Repair' },
  { icon: 'i-lucide-volume-2', title: `${quietFindings}% non-blocking`, detail: 'Easy to get sidetracked by noise' },
  { icon: 'i-lucide-circle-help', title: 'Speculative bugs', detail: 'Pay up front for issues that may never hit' },
]

const recoverPoints = [
  { icon: 'i-lucide-zap', title: 'Ship fast', detail: 'No pre-merge review queue' },
  { icon: 'i-lucide-eye', title: 'Test and review it live', detail: 'Our best skill as humans, on real production' },
  { icon: 'i-lucide-radar', title: `${liveFixes} live fixes merged`, detail: 'Daily check-ins, Sentry, and CI patch real bugs' },
]

defineSlide({
  title: 'Prevent before merge, or fix it live?',
  chapter: 'What broke at scale',
  loop: 'factory',
  notes: `14:20 → 15:10

Point to 88% on the left, then 7% on the right. Pause on testing and reviewing live.

Say
CI and memory have meters. Pricing quality is a deeper engineering question.

Eighty-eight percent of my factory quota goes to gating PRs before merge: Review and Repair. Every commit waits, ninety-four percent of findings never block, and it is easy to get sidetracked by noise.

Meanwhile, my live monitors and bug fixes take seven percent of quota and already merged three hundred and seven fixes from site health, Sentry, and CI.

We forget our most important skill as humans: actually testing and reviewing software once it goes live. On a breaking release, pre-merge Review pays for itself. Everywhere else, shipping fast, reviewing it live, and letting the factory patch real bugs may beat paying the review tax up front.

I can't put one price on a prevented bug, so I track waste in SQLite instead.

If asked
Quota share comes from the 17 to 24 November UTC Payback window (US$1,044.69 API list equivalent across 1,940 turns with usage; subscription billing is separate). Review (US$793.19) plus Repair (US$127.73) is 88%. Routines (US$52.27) plus issue work (US$16.87) is 7%. Conflict resolution, baseline repair, and triage make up the remaining 5%. Live fixes count merged PRs from daily check-ins (163), CI review (103), and Sentry (41) from 15 August to 23 November.

Sources
data/factory/agent-2026-11-24.json and EVIDENCE.md. Harlan GitHub Agent Payback and Journal.`,
})
</script>

<template>
  <DeckHeading size="md">
    Prevent before merge, or fix it live?
    <template #sub>
      What is the review tax worth when your live factory can patch bugs fast?
    </template>
  </DeckHeading>
  <div class="grid gap-10">
    <div class="tradeoff">
      <section class="side deck-panel deck-rise" data-gate>
        <div class="side-head">
          <span class="deck-pill gate-pill">Gate every PR</span>
          <p class="mt-4">
            <b class="deck-num text-[92px] text-[var(--deck-human)]">{{ gateShare }}%</b>
            <span class="deck-label ml-4">of factory quota</span>
          </p>
          <span class="quota-track" aria-hidden="true">
            <span class="quota-fill gate-fill deck-grow" :style="{ width: `${gateShare}%` }" />
          </span>
        </div>
        <ul class="grid gap-6">
          <li v-for="(point, index) in gatePoints" :key="point.title" class="point deck-rise" :style="{ '--i': index + 1 }">
            <span class="point-icon" aria-hidden="true"><UIcon :name="point.icon" /></span>
            <span>
              <strong class="block text-[32px] leading-tight text-highlighted">{{ point.title }}</strong>
              <span class="deck-label block">{{ point.detail }}</span>
            </span>
          </li>
        </ul>
      </section>
      <div class="vs deck-num deck-fade" :style="{ '--i': 2 }" aria-hidden="true">
        vs
      </div>
      <section class="side deck-panel deck-rise" :style="{ '--i': 2 }" data-recover>
        <div class="side-head">
          <span class="deck-pill recover-pill">Ship &amp; recover live</span>
          <p class="mt-4">
            <b class="deck-num text-[92px] text-[var(--deck-factory)]">{{ recoverShare }}%</b>
            <span class="deck-label ml-4">of factory quota</span>
          </p>
          <span class="quota-track" aria-hidden="true">
            <span class="quota-fill recover-fill deck-grow" :style="{ 'width': `${recoverShare}%`, '--i': 2 }" />
          </span>
        </div>
        <ul class="grid gap-6">
          <li v-for="(point, index) in recoverPoints" :key="point.title" class="point deck-rise" :style="{ '--i': index + 3 }">
            <span class="point-icon" aria-hidden="true"><UIcon :name="point.icon" /></span>
            <span>
              <strong class="block text-[32px] leading-tight text-highlighted">{{ point.title }}</strong>
              <span class="deck-label block">{{ point.detail }}</span>
            </span>
          </li>
        </ul>
      </section>
    </div>
    <p class="deck-source deck-rise" :style="{ '--i': 6 }">
      Quota share: Payback, 17 to 24 Nov 2026 (Review + Repair {{ gateShare }}% · routines + fixes {{ recoverShare }}%) · {{ liveFixes }} live fixes merged, Aug to Nov
    </p>
  </div>
</template>

<style scoped>
.tradeoff {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: stretch;
  gap: 32px;
}

.vs {
  align-self: center;
  color: var(--ui-text-dimmed);
  font-size: 40px;
}

.side {
  display: flex;
  flex-direction: column;
  gap: 36px;
  padding: 40px 44px;
}

.side[data-gate] {
  border-color: color-mix(in oklab, var(--deck-human) 45%, var(--ui-border));
}

.side[data-recover] {
  border-color: color-mix(in oklab, var(--deck-factory) 45%, var(--ui-border));
}

.side-head {
  padding-bottom: 32px;
  border-bottom: 1px solid var(--ui-border);
}

.gate-pill {
  border-color: color-mix(in oklab, var(--deck-human) 50%, var(--ui-border));
  color: var(--deck-human);
  font-size: 24px;
}

.recover-pill {
  border-color: color-mix(in oklab, var(--deck-factory) 50%, var(--ui-border));
  color: var(--deck-factory);
  font-size: 24px;
}

.quota-track {
  display: block;
  height: 16px;
  margin-top: 20px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--deck-track);
}

.quota-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  transform-origin: left;
}

.gate-fill {
  background: var(--deck-human);
}

.recover-fill {
  background: var(--deck-factory);
}

.point {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.point-icon {
  display: grid;
  flex: 0 0 56px;
  place-items: center;
  height: 56px;
  margin-top: 2px;
  border-radius: 14px;
  font-size: 28px;
}

.side[data-gate] .point-icon {
  background: color-mix(in oklab, var(--deck-human) 14%, transparent);
  color: var(--deck-human);
}

.side[data-recover] .point-icon {
  background: color-mix(in oklab, var(--deck-factory) 15%, transparent);
  color: var(--deck-factory);
}
</style>
