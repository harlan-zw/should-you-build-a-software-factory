<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const { payback } = snapshot
const monthlyPlan = payback.illustrativeMonthlyPlanUsd
const windowPlan = monthlyPlan * payback.windowDays / 30

const byRole = new Map(payback.roles.map(role => [role.role, role]))
const issueWork = byRole.get('issue_work')!
const reviewFix = byRole.get('review_fix')!
const conflict = byRole.get('conflict_resolution')!
const review = byRole.get('adversarial_review')!

const shareOf = (usd: number) => usd / payback.estimatedUsd
const pct = (usd: number) => Math.round(shareOf(usd) * 100)
const centsPerOutcome = (role: typeof issueWork) => `${Math.round(shareOf(role.estimatedUsd) * windowPlan / role.useful! * 100)}¢`

const reviewShare = pct(review.estimatedUsd)
const repairShare = pct(reviewFix.estimatedUsd)
const conflictShare = pct(conflict.estimatedUsd)
const issueShare = pct(issueWork.estimatedUsd)
const otherShare = 100 - reviewShare - repairShare - conflictShare - issueShare

const reviewMonthly = Math.round(shareOf(review.estimatedUsd) * monthlyPlan)

const slices = [
  { key: 'review', label: 'Review', share: reviewShare, detail: `US$${reviewMonthly}/mo`, tone: 'var(--deck-human)', primary: true },
  { key: 'repair', label: 'Repair', share: repairShare, detail: `${repairShare}%`, tone: 'var(--deck-factory)', primary: false },
  { key: 'other', label: 'Routines', share: otherShare, detail: `${otherShare}%`, tone: 'color-mix(in oklab, var(--deck-factory) 62%, transparent)', primary: false },
  { key: 'conflict', label: 'Conflicts', share: conflictShare, detail: `${conflictShare}%`, tone: 'color-mix(in oklab, var(--deck-factory) 40%, transparent)', primary: false },
  { key: 'issue', label: 'Bug fixes', share: issueShare, detail: `${issueShare}%`, tone: 'color-mix(in oklab, var(--deck-factory) 22%, transparent)', primary: false },
] as const

const equations = [
  {
    icon: 'i-lucide-git-pull-request',
    label: 'Bug fix PR',
    cost: centsPerOutcome(issueWork),
    unit: 'per merged PR',
    meta: `${issueShare}% of plan · ${issueWork.useful} merged`,
    amber: false,
  },
  {
    icon: 'i-lucide-wrench',
    label: 'PR fix after Review',
    cost: centsPerOutcome(reviewFix),
    unit: 'per PR fix',
    meta: `${repairShare}% of plan · ${reviewFix.useful} fixes`,
    amber: false,
  },
  {
    icon: 'i-lucide-bug',
    label: 'Bug caught in Review',
    cost: `US$${reviewMonthly}/mo`,
    unit: 'no priced outcome',
    meta: `${reviewShare}% of plan · Measure first`,
    amber: true,
  },
] as const

defineSlide({
  title: 'What is a bug fix worth?',
  chapter: 'What broke at scale',
  loop: 'factory',
  notes: `14:20 → 15:10

Point to the amber Review slice of the bar, then scan left to right across the three equations.

Say
CI and memory have meters. Pricing the work itself is harder.

I run on flat monthly plans, not API billing. Take an illustrative two hundred and fifty US dollars a month, split by where the quota actually goes.

A merged bug fix PR works out to about five cents. A PR fix after Review is about five cents too. Meanwhile, Review eats seventy-six percent of the plan, roughly a hundred and ninety dollars a month, and Payback has no outcome for it.

The hard question is what the result is worth. Stop one broken release and Review pays for a month. Catch a nit and it saves nothing. Fix a bug I would never have touched and five cents still buys nothing. Add hardware, CI, and weeks building the factory, and ROI turns into guesswork.

So I log turns and outcomes in SQLite and cut waste instead.

If asked
Quota share comes from the 17 to 24 November UTC Payback window: 2,448 turns, 1,940 with usage, US$1,044.69 at 17 November API list rates. Pro-rating US$250/month across 8 days gives US$66.67, or about 5 cents per merged bug fix PR (23 merged) and 5 cents per PR fix after Review (150 useful). Settled outcomes were read on 28 November. Review returns MeasureFirst because the Journal cannot price a bug that never shipped.

Sources
data/factory/agent-2026-11-24.json and EVIDENCE.md. Harlan GitHub Agent Payback.`,
})
</script>

<template>
  <DeckHeading size="md">
    What is a bug fix worth?
    <template #sub>
      Illustrative US${{ monthlyPlan }}/mo flat plans · split by actual quota share
    </template>
  </DeckHeading>
  <div class="grid gap-14">
    <figure class="m-0 deck-rise" :aria-label="`Share of an illustrative US$${monthlyPlan} monthly plan: ${reviewShare}% Review, ${repairShare}% Repair, ${otherShare}% routines, ${conflictShare}% conflicts, ${issueShare}% bug fixes.`">
      <div class="quota-bar" aria-hidden="true">
        <span
          v-for="(slice, index) in slices"
          :key="slice.key"
          class="slice deck-grow"
          :data-primary="slice.primary || undefined"
          :style="{ 'width': `${slice.share}%`, '--slice': slice.tone, '--i': index * 1.5 }"
        >
          <template v-if="slice.primary">
            <b class="deck-num text-[52px]">{{ slice.share }}% Review</b>
            <span>US${{ reviewMonthly }}/mo of flat plan</span>
          </template>
          <template v-else-if="slice.share >= 10">
            <b class="deck-num text-[34px]">{{ slice.share }}%</b>
            <span>{{ slice.label }}</span>
          </template>
        </span>
      </div>
      <ul class="legend deck-source mt-5">
        <li v-for="slice in slices" :key="slice.key" class="flex items-center gap-3">
          <i class="swatch" :style="{ background: slice.tone }" aria-hidden="true" />
          <span :class="slice.primary ? 'text-[var(--deck-human)]' : ''">{{ slice.label }} {{ slice.share }}%</span>
        </li>
      </ul>
    </figure>
    <ol class="equations">
      <li
        v-for="(item, index) in equations"
        :key="item.label"
        class="eq deck-panel deck-rise"
        :data-amber="item.amber || undefined"
        :style="{ '--i': index + 3 }"
      >
        <div class="flex items-center gap-4">
          <span class="eq-icon" aria-hidden="true"><UIcon :name="item.icon" /></span>
          <strong class="text-[32px] leading-tight text-highlighted">{{ item.label }}</strong>
        </div>
        <div class="eq-math" :aria-label="`${item.label}: ${item.cost} cost, unknown value`">
          <b class="deck-num eq-cost">{{ item.cost }}</b>
          <DeckFlowLink />
          <b class="deck-num eq-worth">?</b>
        </div>
        <p class="deck-source">
          {{ item.meta }}
        </p>
      </li>
    </ol>
    <p class="deck-source -mt-4 deck-rise" :style="{ '--i': 7 }">
      Payback quota share, 17 to 24 Nov 2026 · hardware, CI and build time sit outside the plan
    </p>
  </div>
</template>

<style scoped>
.quota-bar {
  display: flex;
  gap: 6px;
  height: 144px;
}

.slice {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  padding: 0 24px;
  overflow: hidden;
  border-radius: 14px;
  background: color-mix(in oklab, var(--slice) 28%, transparent);
  box-shadow: inset 0 0 0 2px color-mix(in oklab, var(--slice) 65%, transparent);
  color: var(--ui-text-toned);
  font-size: 24px;
  line-height: 1.2;
  white-space: nowrap;
  transform-origin: left;
}

.slice[data-primary] {
  padding: 0 36px;
  background:
    repeating-linear-gradient(135deg, color-mix(in oklab, var(--deck-human) 16%, transparent) 0 14px, transparent 14px 28px),
    color-mix(in oklab, var(--deck-human) 10%, transparent);
  box-shadow: inset 0 0 0 2px color-mix(in oklab, var(--deck-human) 75%, transparent);
}

.slice[data-primary] b {
  color: var(--deck-human);
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 40px;
}

.swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 3px;
}

.equations {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.eq {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  padding: 36px 40px;
}

.eq[data-amber] {
  border-color: color-mix(in oklab, var(--deck-human) 50%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-human) 6%, color-mix(in oklab, var(--ui-bg-elevated) 72%, transparent));
}

.eq-icon {
  display: grid;
  flex: 0 0 56px;
  place-items: center;
  height: 56px;
  border-radius: 14px;
  background: color-mix(in oklab, var(--deck-factory) 15%, transparent);
  color: var(--deck-factory);
  font-size: 28px;
}

.eq[data-amber] .eq-icon {
  background: color-mix(in oklab, var(--deck-human) 16%, transparent);
  color: var(--deck-human);
}

.eq-math {
  display: flex;
  align-items: center;
  gap: 20px;
}

.eq-cost {
  color: var(--deck-factory);
  font-size: 64px;
}

.eq[data-amber] .eq-cost {
  color: var(--deck-human);
  font-size: 54px;
}

.eq-worth {
  color: var(--deck-human);
  font-size: 76px;
}
</style>
