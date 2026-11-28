<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const { payback } = snapshot
const number = new Intl.NumberFormat('en-AU')
const cents = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const wholeUsd = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })

const reviewShare = Math.round(payback.review.estimatedUsd / payback.estimatedUsd * 100)
const otherUsd = payback.estimatedUsd - payback.review.estimatedUsd
const otherShare = 100 - reviewShare

const spendSplit = [
  { label: 'Review (unpriced outcome)', share: reviewShare, usd: payback.review.estimatedUsd, tone: 'var(--deck-human)' },
  { label: 'All other work', share: otherShare, usd: otherUsd, tone: 'var(--deck-factory)' },
]

const questions = [
  {
    icon: 'i-lucide-bug',
    title: 'A bug caught on a PR',
    detail: 'Preventing one broken release pays for a month. Catching a nit saves nothing.',
  },
  {
    icon: 'i-lucide-git-pull-request',
    title: 'A bug fix PR',
    detail: 'US$0.73 looks cheap beside my time. It still returns zero if I would never have fixed it.',
  },
  {
    icon: 'i-lucide-receipt',
    title: 'The rest of the bill',
    detail: 'Subscriptions hide token cost. Hardware, CI, and weeks building the factory sit outside it.',
  },
]

defineSlide({
  title: 'What is a bug fix worth?',
  chapter: 'What broke at scale',
  loop: 'factory',
  notes: `14:20 → 15:10

Point to the per-PR prices first, then the amber question mark on Review. Finish on the three questions on the right.

Say
CI and memory have meters. Pricing the work itself is harder.

At API list rates, a merged bug fix PR costs seventy-three cents. A PR fix after Review costs eighty-five cents. On paper that looks cheap beside my time.

Then you look at Review. It took seventy-six percent of the token spend, nearly eight hundred US dollars in one week, and Payback has no priced outcome for it. What is a bug caught on a PR worth? Stop one broken release and it pays for a month. Catch a nit and it saves nothing.

Same for a bug fix PR. Seventy-three cents is cheap only if I would have fixed that bug myself. And the token count still leaves out subscriptions, hardware, CI, and the weeks I spent building and fixing the factory.

So instead of guessing ROI, I log every turn and outcome in SQLite and measure waste directly.

If asked
Payback counts 2,448 turns across 17 to 24 November UTC, with usage reported on 1,940 turns and US$1,044.69 at 17 November API list rates. Subscription billing is separate. Settled outcomes for those turns were read on 28 November. At an illustrative US$150 an hour, US$0.73 breaks even in 18 seconds and US$0.85 in 20 seconds. Review returns a MeasureFirst verdict because the Journal cannot know what a bug would have cost if it shipped.

Sources
data/factory/agent-2026-11-24.json and EVIDENCE.md. Harlan GitHub Agent Payback.`,
})
</script>

<template>
  <DeckHeading size="md">
    What is a bug fix worth?
    <template #sub>
      API list spend, 17 to 24 Nov 2026 · subscription billing is separate
    </template>
  </DeckHeading>
  <div class="grid gap-8">
    <div class="pricing">
      <figure class="m-0 grid gap-6 deck-rise">
        <figcaption class="deck-label">
          What I can price
        </figcaption>
        <ul class="divide-y divide-default border-t border-default">
          <li v-for="(role, index) in payback.roles" :key="role.role" class="role-row deck-rise" :data-unpriced="role.costPerUsefulUsd === null || undefined" :style="{ '--i': index }">
            <div class="min-w-0">
              <strong class="block text-[34px] leading-tight text-highlighted">{{ role.label }}</strong>
              <span v-if="role.useful !== null" class="deck-source">{{ number.format(role.useful) }} useful · US{{ wholeUsd.format(role.estimatedUsd) }} total</span>
              <span v-else class="deck-source">{{ number.format(role.agentTurns) }} turns · US{{ wholeUsd.format(role.estimatedUsd) }} · {{ reviewShare }}% of spend</span>
            </div>
            <div class="text-right">
              <template v-if="role.costPerUsefulUsd !== null">
                <b class="deck-num block text-[46px] text-[var(--deck-factory)]">US{{ cents.format(role.costPerUsefulUsd) }}</b>
                <span class="deck-source">per {{ role.unit }}</span>
              </template>
              <template v-else>
                <span class="unpriced-price">
                  <span class="deck-pill measure-pill">Measure first</span>
                  <b class="deck-num text-[52px] text-[var(--deck-human)]">?</b>
                </span>
                <span class="deck-source block">per {{ role.unit }}</span>
              </template>
            </div>
          </li>
        </ul>
        <div>
          <div class="split" :aria-label="`Share of US${wholeUsd.format(payback.estimatedUsd)} API list spend: ${reviewShare}% Review, ${otherShare}% all other work`">
            <span v-for="part in spendSplit" :key="part.label" class="deck-grow" :style="{ width: `${part.share}%`, background: part.tone }" />
          </div>
          <div class="mt-3 flex items-center justify-between gap-6 deck-source">
            <span class="flex items-center gap-3 text-[var(--deck-human)]">
              <i class="swatch" style="background: var(--deck-human)" aria-hidden="true" />
              {{ reviewShare }}% Review (US{{ wholeUsd.format(payback.review.estimatedUsd) }})
            </span>
            <span class="flex items-center gap-3">
              <i class="swatch" style="background: var(--deck-factory)" aria-hidden="true" />
              {{ otherShare }}% everything else (US{{ wholeUsd.format(otherUsd) }})
            </span>
          </div>
        </div>
      </figure>
      <section class="unpriced deck-panel deck-rise" :style="{ '--i': 3 }">
        <p class="deck-label text-[var(--deck-human)]">
          What I can’t price
        </p>
        <ul class="grid gap-7">
          <li v-for="(item, index) in questions" :key="item.title" class="question deck-rise" :style="{ '--i': index + 4 }">
            <span class="question-icon" aria-hidden="true">
              <UIcon :name="item.icon" />
            </span>
            <div>
              <strong class="block text-[34px] leading-tight text-highlighted">{{ item.title }}</strong>
              <p class="deck-label mt-1.5">
                {{ item.detail }}
              </p>
            </div>
          </li>
        </ul>
      </section>
    </div>
    <p class="deck-source deck-rise" :style="{ '--i': 7 }">
      Harlan GitHub Agent Payback · US{{ wholeUsd.format(payback.estimatedUsd) }} across {{ number.format(payback.turnsWithUsage) }} turns with usage · rates checked 17 Nov · outcomes read 28 Nov
    </p>
  </div>
</template>

<style scoped>
.pricing {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
}

.role-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 16px 0;
}

.role-row[data-unpriced] {
  padding: 18px 20px;
  margin-inline: -20px;
  border-radius: 14px;
  border-color: transparent;
  background: color-mix(in oklab, var(--deck-human) 8%, transparent);
}

.unpriced-price {
  display: inline-flex;
  align-items: center;
  gap: 16px;
}

.measure-pill {
  border-color: color-mix(in oklab, var(--deck-human) 50%, var(--ui-border));
  color: var(--deck-human);
  font-size: 22px;
}

.split {
  display: flex;
  gap: 4px;
  height: 28px;
}

.split span {
  border-radius: 6px;
  transform-origin: left;
}

.swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 3px;
}

.unpriced {
  display: grid;
  gap: 32px;
  padding: 40px 44px;
  border-color: color-mix(in oklab, var(--deck-human) 40%, var(--ui-border));
}

.question {
  display: flex;
  align-items: flex-start;
  gap: 22px;
}

.question-icon {
  display: grid;
  flex: 0 0 64px;
  place-items: center;
  height: 64px;
  margin-top: 4px;
  border-radius: 16px;
  background: color-mix(in oklab, var(--deck-human) 14%, transparent);
  color: var(--deck-human);
  font-size: 32px;
}
</style>
