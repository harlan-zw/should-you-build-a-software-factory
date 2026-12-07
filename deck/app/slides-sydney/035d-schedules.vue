<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const number = new Intl.NumberFormat('en-AU')

/** Scheduled / automated maintenance PRs only (15 Aug – 29 Nov 2026, agent-2026-11-30.json). */
const automations = [...snapshot.mergedBySource]
  .filter(source => source.routine)
  .sort((a, b) => b.merged - a.merged)

const max = Math.max(...automations.map(source => source.merged))
const totalMerged = automations.reduce((sum, source) => sum + source.merged, 0)
const scheduledRuns = snapshot.work.routine.runs
const candidates = snapshot.work.routine.candidates
const mergeRatePct = Math.round((totalMerged / candidates) * 100)

const funnel = [
  { label: 'Scheduled runs', value: number.format(scheduledRuns), note: '15 Aug – 30 Nov · 3.5 mo', owner: 'neutral' as const },
  { label: 'Work spotted', value: number.format(candidates), note: 'Candidates found', owner: 'factory' as const },
  { label: 'PRs merged', value: number.format(totalMerged), note: `${mergeRatePct}% of candidates merged`, owner: 'factory' as const },
]

defineSlide({
  title: 'Self-healing projects',
  chapter: 'So what',
})
</script>

<template>
  <DeckHeading size="md">
    Self-healing projects
  </DeckHeading>
  <div class="schedule">
    <figure class="m-0 min-w-0 deck-rise" role="img" :aria-label="`Merged automation PRs by schedule: ${automations.map(a => `${a.label} ${a.merged}`).join(', ')}. Total ${totalMerged} merged PRs.`">
      <ul class="sources">
        <li v-for="source in automations" :key="source.source" class="source">
          <div class="source-name">
            <strong>{{ source.label }}</strong>
            <span>{{ source.detail }}</span>
          </div>
          <DeckCellBar :value="source.merged" :max="max" :cells="16" owner="factory" :label="`${source.label}: ${source.merged} merges`" />
          <b class="deck-fig">{{ source.merged }}</b>
        </li>
      </ul>
    </figure>

    <dl class="extras">
      <div
        v-for="(item, index) in funnel"
        :key="item.label"
        class="extra deck-rise"
        :data-owner="item.owner"
        :style="{ '--i': index * 0.2 + 0.35 }"
      >
        <dt class="deck-eyebrow">
          {{ item.label }}
        </dt>
        <dd class="m-0">
          <DeckStat size="md" :value="item.value" :owner="item.owner" />
          <span class="extra-note">{{ item.note }}</span>
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.schedule {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(380px, 0.78fr);
  align-items: center;
  gap: var(--deck-s-8);
  width: 100%;
}

.sources {
  display: grid;
  gap: var(--deck-s-5);
}

.source {
  display: grid;
  grid-template-columns: 380px minmax(0, 1fr) 92px;
  align-items: center;
  gap: var(--deck-s-5);
}

.source-name {
  display: grid;
  gap: 4px;
}

.source-name strong {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 560;
  line-height: 1.15;
}

.source-name span {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 18px;
  line-height: 1.2;
}

.source .deck-fig {
  font-size: var(--deck-fs-lead);
  text-align: right;
}

.source :deep(.cell-bar) {
  --cell-h: 26px;
  --cell-gap: 5px;
}

.extras {
  display: grid;
  gap: var(--deck-s-5);
  margin: 0;
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.extra {
  display: grid;
  gap: var(--deck-s-2);
}

.extra + .extra {
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

.extra dd {
  display: grid;
  gap: 8px;
}

.extra[data-owner='neutral'] :deep(.deck-fig) {
  color: var(--ui-text-highlighted);
}

.extra[data-owner='factory'] :deep(.deck-fig) {
  color: var(--deck-factory);
}

.extra-note {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 19px;
  line-height: 1.2;
}
</style>
