<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const { payback } = snapshot
const number = new Intl.NumberFormat('en-AU')
const usd = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })
const dateLabel = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const paybackWindow = `${dateLabel.format(new Date(payback.firstTurnAt))} to ${dateLabel.format(new Date(Date.parse(snapshot.to) - 1))}`

const waste = [
  { label: 'Conflict resolution', ...payback.conflictResolution },
  { label: 'Repair', ...payback.repair },
].sort((a, b) => b.wastedPercent - a.wastedPercent)

const steps = [
  { icon: 'i-lucide-database', title: 'SQLite Journal', detail: 'Every turn, task and outcome' },
  { icon: 'i-lucide-chart-no-axes-column', title: 'Stats and Payback', detail: 'What each kind of work returned' },
  { icon: 'i-lucide-history', title: 'Replay past PRs', detail: 'Test a rule on saved cases' },
]
const replay = { eligible: 4, owned: 24, replayed: 32 }

defineSlide({
  title: 'Replay a rule before it ships',
  chapter: 'What broke at scale',
  loop: 'factory',
  notes: `15:10 → 16:00

Point to SQLite, then Payback. Finish on the replay result.

Say
Because I can’t price every bug, I keep the factory’s records in SQLite and track waste instead. Payback shows what each kind of work returned. Conflict resolution wasted almost three in four turns. Repair wasted about two in five.

I used saved PRs to replay a dependency rule. Four of my twenty-four PRs qualified for the auto-merge label. They still need fresh Review.

So after all of that, should you actually build one?

If asked
Without the split, none of the 32 would qualify. With it, 4 to 21 of the 24 owned PRs could qualify. The low figure keeps non-version edits. The high figure assumes the agent follows the new scope. The replay assumes direct lockfile dependencies follow the manifests.

Payback records turns from 17 November, when turn tracking started, to 23 November. It counted 179 conflict resolution turns and 346 Repair turns. A wasted turn went to work that produced nothing or needed Action Required. On 20 November, three days into tracking, Payback showed 61 percent for Repair. Review has no recorded Payback outcome, even though Stats counts findings. Payback priced 1,705 Review turns at US$793 at API list rates. Subscription billing is separate.

Across all 2,448 turns, Payback logged 5.4 billion input tokens and 12.4 million output tokens. 96 percent of input was cached. Usage was reported for 1,940 turns. US$1,045 is the API list value.

Sources
data/factory/agent-2026-11-24.json. Harlan GitHub Agent Stats and Payback. Replay documented in Harlan Agent Kit #694.
https://github.com/harlan-zw/harlan-agent-kit/pull/694
https://github.com/harlan-zw/harlan-agent-kit/tree/main/packages/harlan-github-agent
https://developers.openai.com/api/docs/pricing
Archived architecture: /factory/index.html?theme=dark&present=1#view=work`,
})
</script>

<template>
  <DeckHeading size="md">
    Replay a rule before it ships
  </DeckHeading>
  <div class="grid gap-12">
    <ol class="pipeline" aria-label="The Journal feeds Stats and Payback, which feed replays of past PRs">
      <template v-for="(step, index) in steps" :key="step.title">
        <li v-if="index" class="flex deck-fade" :style="{ '--i': index }" aria-hidden="true">
          <DeckFlowLink />
        </li>
        <li class="step deck-panel deck-rise" :style="{ '--i': index }">
          <span class="step-icon"><UIcon :name="step.icon" /></span>
          <span>
            <strong>{{ step.title }}</strong>
            <span class="deck-source block">{{ step.detail }}</span>
          </span>
        </li>
      </template>
    </ol>
    <div class="evidence">
      <figure class="m-0 min-w-0 deck-rise" :style="{ '--i': 3 }">
        <figcaption class="deck-label mb-7">
          Agent turns with no useful outcome
        </figcaption>
        <dl class="grid gap-7">
          <div v-for="(item, index) in waste" :key="item.label" class="waste-row">
            <dt>
              <strong class="block text-[34px] text-highlighted">{{ item.label }}</strong>
              <span class="deck-source">{{ number.format(item.agentTurns) }} turns</span>
            </dt>
            <dd class="flex items-center gap-6">
              <span class="deck-bar flex-1" aria-hidden="true">
                <span class="deck-grow waste" :style="{ 'width': `${item.wastedPercent}%`, '--i': index + 4 }" />
              </span>
              <b class="deck-num w-[130px] text-right text-[52px]">{{ item.wastedPercent }}%</b>
            </dd>
          </div>
        </dl>
        <p class="deck-source mt-6">
          Payback · {{ paybackWindow }} · tracking began 17 Nov
        </p>
      </figure>
      <figure class="replay deck-rise" :style="{ '--i': 4 }">
        <figcaption class="deck-label">
          Separate major upgrades, then replay
        </figcaption>
        <ol class="dots" :aria-label="`${replay.eligible} of ${replay.owned} owned PRs eligible for the auto-merge label`">
          <li v-for="n in replay.owned" :key="n" :data-on="n <= replay.eligible || undefined" class="deck-fade" :style="{ '--i': n * 0.25 }" />
        </ol>
        <p class="mt-6">
          <strong class="deck-num text-[72px] text-[var(--deck-factory)]">{{ replay.eligible }} of {{ replay.owned }}</strong>
          <span class="deck-label block">owned PRs eligible for the auto-merge label · {{ replay.replayed }} replayed</span>
        </p>
      </figure>
    </div>
    <p class="deck-source -mt-4 deck-rise" :style="{ '--i': 6 }">
      Review: {{ number.format(payback.review.agentTurns) }} turns, {{ usd.format(payback.review.estimatedUsd) }} at API list rates · subscription billing is separate
    </p>
  </div>
</template>

<style scoped>
.pipeline {
  display: flex;
  align-items: stretch;
}

.step {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  gap: 22px;
  padding: 24px 28px;
}

.step strong {
  color: var(--ui-text-highlighted);
  font-size: 34px;
  line-height: 1.2;
}

.step-icon {
  display: grid;
  flex: 0 0 72px;
  place-items: center;
  height: 72px;
  border-radius: 18px;
  background: color-mix(in oklab, var(--deck-factory) 15%, transparent);
  color: var(--deck-factory);
  font-size: 38px;
}

.evidence {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 80px;
}

.waste-row {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  align-items: center;
  gap: 32px;
}

.waste {
  background: var(--deck-fail) !important;
}

.replay {
  margin: 0;
  padding-left: 64px;
  border-left: 1px solid var(--ui-border);
}

.dots {
  display: grid;
  grid-template-columns: repeat(12, 36px);
  gap: 14px;
  margin-top: 28px;
}

.dots li {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--deck-track);
}

.dots li[data-on] {
  background: var(--deck-factory);
  box-shadow: 0 0 18px -2px color-mix(in oklab, var(--deck-factory) 80%, transparent);
}
</style>
