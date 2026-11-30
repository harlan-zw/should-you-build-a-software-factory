<script setup lang="ts">
import type { Owner } from '~/utils/owner'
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
  chapter: 'Moving the money',
  loop: 'factory',
  notes: `13:55 → 14:45

Point to the 88% gate row across the top, then the shorter 7% live row and the amber Test live step below.

Say
Eighty-eight percent of my factory quota goes to gating PRs before merge: Review and Repair. Every commit waits, ninety-four percent of findings never block, and it is easy to get sidetracked by noise.

Meanwhile, my scheduled monitors and issue work take seven percent of quota. Since August, the live monitors alone merged three hundred and seven fixes from site health, Sentry, and CI.

So I'd allocate by risk. Where a rollback is expensive, gate before merge: a library release breaks other people's builds, and a ledger bug is a regulator letter. Where a rollback is cheap, like my sites, ship, test it live, and let the factory patch real bugs.

I can't put one price on a prevented bug, so I track waste in SQLite instead. Before that: money isn't the only thing the gate spends.

If asked
The 88% and 7% are one week. The 307 live fixes are three months, 15 August to 23 November. Don't put them in one sentence. Quota share comes from the 17 to 24 November UTC Payback window (US$1,044.69 API list equivalent across 1,940 turns with usage; subscription billing is separate). Review (US$793.19) plus Repair (US$127.73) is 88%. Routines (US$52.27) plus issue work (US$16.87) is 7%. Conflict resolution, baseline repair, and triage make up the remaining 5%. Live fixes count merged PRs from daily check-ins (163), CI review (103), and Sentry (41) from 15 August to 23 November.

Sources
data/factory/agent-2026-11-24.json and EVIDENCE.md. Harlan GitHub Agent Payback and Journal.`,
})
</script>

<template>
  <DeckHeading size="md">
    Prevent before merge, or fix it live?
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-6)]">
    <div class="lanes">
      <section class="lane deck-rise" :aria-label="`Gate every PR: ${gateShare}% of factory quota`">
        <DeckStat size="lg" :value="gateShare" unit="%">
          of factory quota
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
          <DeckCellBar :value="gateShare" :max="100" :cells="25" owner="factory" :label="`${gateShare}% of factory quota`" />
          <p class="deck-label">
            {{ quietFindings }}% non-blocking findings · slower merges
          </p>
        </div>
      </section>

      <section class="lane deck-rise" :style="{ '--i': 3 }" :aria-label="`Ship and recover live: ${recoverShare}% of factory quota`">
        <DeckStat size="lg" :value="recoverShare" unit="%">
          of factory quota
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
          <DeckCellBar :value="recoverShare" :max="100" :cells="25" owner="factory" :label="`${recoverShare}% of factory quota`" />
          <p class="deck-label">
            Human eyes on production · {{ liveFixes }} live fixes merged
          </p>
        </div>
      </section>
    </div>

    <p class="deck-source deck-rise" :style="{ '--i': 6 }">
      Payback quota share, 17 to 24 Nov 2026 · {{ liveFixes }} merged fixes from daily check-ins, Sentry and CI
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
