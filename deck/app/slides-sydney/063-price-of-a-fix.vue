<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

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

interface FlowNode { label: string, owner: Owner }

const gateFlow: FlowNode[] = [
  { label: 'PR', owner: 'neutral' },
  { label: 'Review', owner: 'factory' },
  { label: 'Repair', owner: 'factory' },
  { label: 'Review', owner: 'factory' },
  { label: 'Merge', owner: 'neutral' },
]

const liveFlow: FlowNode[] = [
  { label: 'Merge', owner: 'neutral' },
  { label: 'Test live', owner: 'human' },
  { label: 'Monitor & fix', owner: 'factory' },
]

defineSlide({
  title: 'Prevent before merge, or fix it live?',
  chapter: 'Review off',
  loop: 'factory',
  notes: `13:45 → 14:25

Point to the 86% gate row across the top, then the shorter 9% live row and the amber Test live step below.

Say
Eighty-six percent of my spend at list price goes to gating PRs before merge: Review and Repair. Every commit waits, ninety-three percent of findings never block, and it is easy to get sidetracked by noise.

Meanwhile, my scheduled routines and issue work take nine percent of that spend.

Now a longer count. Since August, check-ins, Sentry and CI review merged three hundred and seven fixes.

So I'd allocate by rollback cost. Where a rollback is expensive, gate before merge: a library release breaks other people's builds, and a ledger bug is a regulator letter. Where a rollback is cheap, like my sites, ship, test it live, and let the factory patch real bugs. That only works with a strong verification loop.

If asked
The 86% and 9% are 17 to 29 November. The 93% is 29 September to 29 November. The 307 fixes are three and a half months, 15 August to 29 November. Don't put them in one sentence. The spend share comes from the 17 to 29 November UTC Payback window (US$1,479.88 API list equivalent across 2,732 turns with usage; API list price; I pay flat plans). Review (US$1,106.37) plus Repair (US$164.66) is 86%. Routines (US$100.62) plus issue work (US$37.95) is 9%. Conflict resolution, baseline repair, and triage make up the remaining 5% (4.75%; the room reveal bars round it to 4%). The 307 count merged PRs from daily check-ins (163), CI review (103), and Sentry (41) from 15 August to 29 November. CI review fixes failing and flaky checks, not production bugs.

Sources
data/factory/agent-2026-11-30.json and EVIDENCE.md E22. Harlan GitHub Agent Payback and Journal.`,
})
</script>

<template>
  <DeckHeading size="md">
    Prevent before merge, or fix it live?
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-6)]">
    <div class="lanes">
      <section class="lane deck-rise" :aria-label="`Gate every PR: ${gateShare}% of list-price spend`">
        <DeckStat size="lg" :value="gateShare" unit="%">
          of list-price spend
        </DeckStat>
        <div class="lane-body">
          <ol class="chain">
            <template v-for="(node, index) in gateFlow" :key="`${node.label}-${index}`">
              <li v-if="index" class="chain-link deck-fade" :style="{ '--i': index }" aria-hidden="true">
                <DeckFlowLink />
              </li>
              <li class="deck-rise" :style="{ '--i': index }">
                <DeckChip class="node" :owner="node.owner">
                  {{ node.label }}
                </DeckChip>
              </li>
            </template>
          </ol>
          <DeckCellBar :value="gateShare" :max="100" :cells="25" owner="factory" :label="`${gateShare}% of list-price spend`" />
          <p class="deck-label">
            {{ quietFindings }}% non-blocking findings, 29 Sep to 29 Nov · slower merges
          </p>
        </div>
      </section>

      <section class="lane deck-rise" :style="{ '--i': 3 }" :aria-label="`Ship and recover live: ${recoverShare}% of list-price spend`">
        <DeckStat size="lg" :value="recoverShare" unit="%">
          of list-price spend
        </DeckStat>
        <div class="lane-body">
          <ol class="chain">
            <template v-for="(node, index) in liveFlow" :key="node.label">
              <li v-if="index" class="chain-link deck-fade" :style="{ '--i': index + 3 }" aria-hidden="true">
                <DeckFlowLink />
              </li>
              <li class="deck-rise" :style="{ '--i': index + 3 }">
                <DeckChip class="node" :owner="node.owner">
                  {{ node.label }}
                </DeckChip>
              </li>
            </template>
          </ol>
          <DeckCellBar :value="recoverShare" :max="100" :cells="25" owner="factory" :label="`${recoverShare}% of list-price spend`" />
          <p class="deck-label">
            Human eyes on production · {{ liveFixes }} fixes from check-ins, Sentry and CI review since 15 Aug
          </p>
        </div>
      </section>
    </div>

    <p class="deck-source deck-rise" :style="{ '--i': 6 }">
      Payback list-price spend, 17 to 29 Nov 2026 · findings 29 Sep to 29 Nov · {{ liveFixes }} merged fixes 15 Aug to 29 Nov
    </p>
  </div>
</template>

<style scoped>
.lanes {
  display: grid;
  border-block: 1px solid var(--ui-border);
}

.lane {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-7);
  padding-block: var(--deck-s-6);
}

.lane + .lane {
  border-top: 1px solid var(--ui-border);
}

.lane-body {
  display: grid;
  gap: var(--deck-s-4);
}

.lane-body :deep(.cell-bar) {
  --cell-h: 20px;
}

.chain {
  display: flex;
  align-items: center;
}

.chain-link {
  display: flex;
  flex-shrink: 0;
}

.chain .node {
  padding-block: var(--deck-s-2);
  padding-inline: var(--deck-s-2) var(--deck-s-4);
  font-size: var(--deck-fs-body);
}

.chain .node:not([data-owner='human']) {
  color: var(--ui-text-highlighted);
}
</style>
