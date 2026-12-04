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
  chapter: 'Spare',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Prevent before merge, or fix it live?
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-6)]">
    <div class="lanes">
      <section class="lane deck-rise" :aria-label="`Gate every PR: ${gateShare}% of API-price spend`">
        <DeckStat size="lg" :value="gateShare" unit="%">
          of API-price spend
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
          <DeckCellBar :value="gateShare" :max="100" :cells="25" owner="factory" :label="`${gateShare}% of API-price spend`" />
          <p class="deck-label">
            {{ quietFindings }}% non-blocking findings, 29 Sep to 29 Nov · slower merges
          </p>
        </div>
      </section>

      <section class="lane deck-rise" :style="{ '--i': 3 }" :aria-label="`Ship and recover live: ${recoverShare}% of API-price spend`">
        <DeckStat size="lg" :value="recoverShare" unit="%">
          of API-price spend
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
          <DeckCellBar :value="recoverShare" :max="100" :cells="25" owner="factory" :label="`${recoverShare}% of API-price spend`" />
          <p class="deck-label">
            Human eyes on production · {{ liveFixes }} fixes from check-ins, Sentry and CI review since 15 Aug
          </p>
        </div>
      </section>
    </div>
    <p class="verdict deck-rise" :style="{ '--i': 5 }">
      Match the gate to the blast radius. Hospitals and banks gate every PR; most of my repos can fix live.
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

.verdict {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  line-height: 1.3;
}
</style>
