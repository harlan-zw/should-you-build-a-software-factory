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
  { title: 'SQLite Journal', detail: 'Every turn, task and outcome' },
  { title: 'Stats and Payback', detail: 'What each kind of work returned' },
  { title: 'Replay past PRs', detail: 'Test a rule on saved cases' },
]
const replay = { eligible: 4, owned: 24, replayed: 32 }

defineSlide({
  title: 'Replay a rule before it ships',
  chapter: 'Spare',
  loop: 'factory',
  notes: `Spare. Cut from the main run on 1 December 2026 after the flow review. Kept for its visual.

Point to SQLite, then Payback. Finish on the replay result.

Say
Payback shows what each kind of work returned. Conflict resolution wasted almost three in four turns. Repair wasted about two in five.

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
  <div class="grid gap-[var(--deck-s-7)]">
    <ol class="pipeline" aria-label="The Journal feeds Stats and Payback, which feed replays of past PRs">
      <template v-for="(step, index) in steps" :key="step.title">
        <li v-if="index" class="flex deck-fade" :style="{ '--i': index }" aria-hidden="true">
          <DeckFlowLink />
        </li>
        <li class="step deck-rise" :style="{ '--i': index }">
          <DeckOwnerMark owner="factory" :size="32" />
          <span>
            <strong>{{ step.title }}</strong>
            <span class="deck-source block">{{ step.detail }}</span>
          </span>
        </li>
      </template>
    </ol>
    <div class="evidence">
      <figure class="m-0 min-w-0 deck-rise" :style="{ '--i': 3 }">
        <figcaption class="deck-eyebrow">
          Agent turns with no useful outcome
        </figcaption>
        <dl class="waste">
          <div v-for="item in waste" :key="item.label" class="waste-row">
            <dt>
              <strong>{{ item.label }}</strong>
              <span class="deck-source block">{{ number.format(item.agentTurns) }} turns</span>
            </dt>
            <dd class="waste-bar">
              <DeckCellBar :value="item.wastedPercent" :max="100" :cells="10" owner="factory" :label="`${item.label}: ${item.wastedPercent}% of turns wasted`" />
              <b class="deck-fig">{{ item.wastedPercent }}<small>%</small></b>
            </dd>
          </div>
        </dl>
        <p class="deck-source">
          Payback · {{ paybackWindow }} · tracking began 17 Nov
        </p>
      </figure>
      <figure class="replay deck-rise" :style="{ '--i': 4 }">
        <figcaption class="deck-eyebrow">
          Separate major upgrades, then replay
        </figcaption>
        <ol class="cells" :aria-label="`${replay.eligible} of ${replay.owned} owned PRs eligible for the auto-merge label`">
          <li v-for="n in replay.owned" :key="n" :class="n <= replay.eligible ? 'deck-tex' : undefined" :data-on="n <= replay.eligible || undefined" />
        </ol>
        <DeckStat :value="`${replay.eligible} of ${replay.owned}`">
          owned PRs eligible for the auto-merge label · {{ replay.replayed }} replayed
        </DeckStat>
      </figure>
    </div>
    <p class="deck-source deck-rise" :style="{ '--i': 6 }">
      Review: {{ number.format(payback.review.agentTurns) }} turns, {{ usd.format(payback.review.estimatedUsd) }} at API list rates · subscription billing is separate
    </p>
  </div>
</template>

<style scoped>
.pipeline {
  display: flex;
  align-items: center;
  padding-block: var(--deck-s-5);
  border-block: 1px solid var(--ui-border);
}

.pipeline > li[aria-hidden] {
  margin-inline: var(--deck-s-3);
}

.step {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  gap: var(--deck-s-3);
}

.step strong {
  display: block;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  line-height: 1.2;
}

.evidence {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: var(--deck-s-8);
}

.evidence figure {
  display: grid;
  align-content: start;
  gap: var(--deck-s-5);
}

.waste {
  display: grid;
  gap: var(--deck-s-5);
}

.waste-row {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-5);
}

.waste-row strong {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
}

.waste-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 132px;
  align-items: center;
  gap: var(--deck-s-4);
}

.waste-bar .deck-fig {
  font-size: var(--deck-fs-card);
  text-align: right;
}

.waste-bar :deep(.cell-bar) {
  --cell-h: 28px;
  --cell-gap: 5px;
}

.evidence .replay {
  margin: 0;
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.cells {
  display: grid;
  grid-template-columns: repeat(12, 32px);
  gap: var(--deck-s-2);
}

.cells li {
  position: relative;
  aspect-ratio: 1;
}

.cells li:not([data-on])::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}

.cells li:not([data-on]) {
  box-shadow: inset 0 0 0 1px var(--deck-track);
}
</style>
