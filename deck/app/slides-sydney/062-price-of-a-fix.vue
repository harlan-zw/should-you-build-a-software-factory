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

type Owner = 'neutral' | 'factory' | 'human'
interface FlowNode { icon: string, label: string, owner: Owner }

const gateFlow: FlowNode[] = [
  { icon: 'i-lucide-git-pull-request', label: 'PR', owner: 'neutral' },
  { icon: 'i-lucide-clipboard-check', label: 'Review', owner: 'factory' },
  { icon: 'i-lucide-wrench', label: 'Repair', owner: 'factory' },
  { icon: 'i-lucide-clipboard-check', label: 'Review', owner: 'factory' },
  { icon: 'i-lucide-git-merge', label: 'Merge', owner: 'neutral' },
]

const liveFlow: FlowNode[] = [
  { icon: 'i-lucide-git-merge', label: 'Merge', owner: 'neutral' },
  { icon: 'i-lucide-eye', label: 'Test live', owner: 'human' },
  { icon: 'i-lucide-radar', label: 'Monitor & fix', owner: 'factory' },
]

defineSlide({
  title: 'Prevent before merge, or fix it live?',
  chapter: 'Moving the money',
  loop: 'factory',
  notes: `13:15 → 14:05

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
  <div class="grid gap-10">
    <div class="lanes">
      <section class="lane deck-rise" :aria-label="`Gate every PR: ${gateShare}% of factory quota`">
        <div class="stat">
          <b class="deck-num text-[116px] text-[var(--deck-factory)]">{{ gateShare }}%</b>
          <span class="deck-label block mt-2">of factory quota</span>
        </div>
        <div class="lane-body">
          <ol class="chain">
            <template v-for="(node, index) in gateFlow" :key="`${node.label}-${index}`">
              <li v-if="index" class="chain-link deck-fade" :style="{ '--i': index }" aria-hidden="true">
                <DeckFlowLink />
              </li>
              <li class="node deck-panel deck-rise" :data-owner="node.owner" :style="{ '--i': index }">
                <UIcon :name="node.icon" class="node-icon" aria-hidden="true" />
                <span>{{ node.label }}</span>
              </li>
            </template>
          </ol>
          <span class="bar-track" aria-hidden="true">
            <span class="bar-fill deck-grow" :style="{ width: `${gateShare}%` }" />
          </span>
          <p class="deck-label">
            {{ quietFindings }}% non-blocking findings · slower merges
          </p>
        </div>
      </section>

      <section class="lane deck-rise" :style="{ '--i': 3 }" :aria-label="`Ship and recover live: ${recoverShare}% of factory quota`">
        <div class="stat">
          <b class="deck-num text-[116px] text-[var(--deck-human)]">{{ recoverShare }}%</b>
          <span class="deck-label block mt-2">of factory quota</span>
        </div>
        <div class="lane-body">
          <ol class="chain">
            <template v-for="(node, index) in liveFlow" :key="node.label">
              <li v-if="index" class="chain-link deck-fade" :style="{ '--i': index + 3 }" aria-hidden="true">
                <DeckFlowLink />
              </li>
              <li class="node deck-panel deck-rise" :data-owner="node.owner" :style="{ '--i': index + 3 }">
                <UIcon :name="node.icon" class="node-icon" aria-hidden="true" />
                <span>{{ node.label }}</span>
              </li>
            </template>
          </ol>
          <span class="bar-track" aria-hidden="true">
            <span class="bar-fill bar-live deck-grow" :style="{ 'width': `${recoverShare}%`, '--i': 4 }" />
          </span>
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
  gap: 56px;
  padding: 48px 0;
}

.lane + .lane {
  border-top: 1px solid var(--ui-border);
}

.lane-body {
  display: grid;
  gap: 24px;
}

.chain {
  display: flex;
  align-items: center;
}

.chain-link {
  display: flex;
  flex-shrink: 0;
}

.node {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 18px 26px;
  color: var(--ui-text-highlighted);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;
}

.node-icon {
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  color: var(--ui-text-muted);
}

.node[data-owner='factory'] {
  border-color: color-mix(in oklab, var(--deck-factory) 50%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-factory) 10%, color-mix(in oklab, var(--ui-bg-elevated) 72%, transparent));
}

.node[data-owner='factory'] .node-icon {
  color: var(--deck-factory);
}

.node[data-owner='human'] {
  border-color: var(--deck-human);
  background: color-mix(in oklab, var(--deck-human) 14%, color-mix(in oklab, var(--ui-bg-elevated) 72%, transparent));
  box-shadow: 0 0 36px -8px color-mix(in oklab, var(--deck-human) 55%, transparent);
  color: var(--deck-human);
}

.node[data-owner='human'] .node-icon {
  color: var(--deck-human);
}

.bar-track {
  display: block;
  height: 18px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--deck-track);
}

.bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--deck-factory);
  transform-origin: left;
}

.bar-live {
  background: var(--deck-human);
}
</style>
