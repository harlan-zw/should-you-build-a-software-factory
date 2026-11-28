<script setup lang="ts">
import { defineSlide } from '#imports'
import dashboard from '../../../data/factory/sydney-nov20-dashboard.json'

const payback = dashboard.payback
const apiValue = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(payback.reviewEstimatedUsd)
const work = [
  { label: 'Repair', percent: payback.repairWastedPercent },
  { label: 'Conflict resolution', percent: payback.conflictWastedPercent },
]

defineSlide({
  title: 'Replay a rule before it ships',
  chapter: 'What broke and what I changed',
  loop: 'factory',
  notes: `12:15 → 13:15

Point to SQLite, then Payback. Finish on the replay result.

Say
I keep the factory’s records in SQLite. For Repair and conflict resolution, over sixty percent of settled or blocked turns had no useful outcome.

I used saved PRs to replay a dependency rule. Four of my twenty-four PRs qualified for the auto-merge label. They still need fresh Review.

If asked
Without the split, none of the 32 would qualify. With it, 4 to 21 of the 24 owned PRs could qualify. The low figure keeps non-version edits. The high figure assumes the agent follows the new scope. The replay assumes direct lockfile dependencies follow the manifests.

In the 23 August to 20 November dashboard export, Payback counted 172 Repair turns and 74 conflict resolution turns in total. The percentages use only turns on settled or blocked work. That includes work with no useful outcome and work that needed human action. Payback priced reported Review usage at US$293.08 across a row with 849 turns. Review has no recorded Payback merge outcome, even though Stats counts findings. The cost prices reported tokens at configured rates. Subscription billing is separate.

In an earlier 17 to 19 November sample, Payback logged 889.9 million input tokens and 2.7 million output tokens. 95 percent of reported input was cached. Usage was reported for 550 of 795 turns. US$199.26 is the API list value for that sample.

Sources
Harlan GitHub Agent Stats and Payback. Replay documented in Harlan Agent Kit #694.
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
  <div class="evidence">
    <div class="evidence-flow" aria-label="Local records support reports and evaluation on saved cases">
      <div>
        SQLite Journal
      </div>
      <UIcon name="i-lucide-arrow-right" class="size-11 text-primary" aria-hidden="true" />
      <div>
        Stats and Payback
      </div>
      <UIcon name="i-lucide-arrow-right" class="size-11 text-primary" aria-hidden="true" />
      <div>
        Replay past PRs
      </div>
    </div>
    <div class="grid grid-cols-2 gap-12 border-t border-default pt-6">
      <figure class="m-0 min-w-0">
        <figcaption class="text-[34px] font-semibold text-highlighted">
          Turns without a useful outcome
        </figcaption>
        <dl class="mt-3 grid gap-3">
          <div v-for="item in work" :key="item.label" class="grid grid-cols-[1fr_1.1fr] items-center gap-4 text-[25px]">
            <dt class="text-toned">
              {{ item.label }}
            </dt>
            <dd class="flex items-center gap-4 font-mono text-highlighted">
              <span class="h-2 flex-1 rounded-full bg-elevated" aria-hidden="true">
                <span class="block h-full rounded-full bg-[var(--ui-color-primary-400)]" :style="{ width: `${item.percent}%` }" />
              </span>
              {{ item.percent }}%
            </dd>
          </div>
        </dl>
        <p class="mb-0 mt-3 text-[24px] text-toned">
          Settled or blocked work · 23 Aug to 20 Nov
        </p>
      </figure>
      <figure class="m-0 min-w-0 border-l border-default pl-8">
        <figcaption class="text-[34px] font-semibold text-highlighted">
          Separate major upgrades
        </figcaption>
        <p class="replay-outcome">
          <strong>4 of 24</strong>
          owned PRs eligible for the auto-merge label
        </p>
        <p class="mb-0 text-[24px] text-toned">
          32 PRs replayed
        </p>
      </figure>
    </div>
    <p class="m-0 text-[24px] text-toned">
      Payback · Review · US{{ apiValue }} in estimated API cost · {{ payback.reviewAgentTurns }} turns
    </p>
  </div>
</template>

<style scoped>
.evidence { display: grid; gap: 30px; }
.evidence-flow { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items: center; gap: 24px; }
.evidence-flow div { padding: 20px 22px; border: 1px solid var(--ui-border); border-radius: 12px; background: var(--ui-bg-elevated); color: var(--ui-text-highlighted); font-size: 33px; font-weight: 650; }
.replay-outcome { margin-block: 8px; color: var(--ui-text-toned); font-size: 28px; }
.replay-outcome strong { display: block; color: var(--ui-color-primary-300); font: 650 62px/1.2 var(--font-mono); }
</style>
