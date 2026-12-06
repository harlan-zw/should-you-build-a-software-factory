<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const number = new Intl.NumberFormat('en-AU')
const sources = snapshot.mergedBySource
const max = Math.max(...sources.map(source => source.merged))

/** Additional offloaded maintenance totals across the same 15 Aug – 29 Nov window (agent-2026-11-30.json). */
const alsoHandled = [
  { label: 'PR fixes after review', value: snapshot.stats.fixCommits },
  { label: 'Conflicts resolved', value: snapshot.stats.conflictResolutions },
  { label: 'Issues triaged', value: snapshot.work.issueTriage.completed },
]

defineSlide({
  title: 'Less boring work',
  chapter: 'So what',
})
</script>

<template>
  <DeckHeading size="md">
    Less boring work
  </DeckHeading>
  <div class="schedule">
    <figure class="m-0 min-w-0 deck-rise">
      <ul class="sources">
        <li v-for="source in sources" :key="source.source" class="source">
          <strong>{{ source.label }}</strong>
          <DeckCellBar :value="source.merged" :max="max" :cells="16" :owner="source.routine ? 'factory' : 'neutral'" :label="`${source.label}: ${source.merged} merges`" />
          <b class="deck-fig">{{ source.merged }}</b>
        </li>
      </ul>
      <p class="legend deck-source">
        <span class="key"><i class="sw deck-tex" data-owner="factory" aria-hidden="true" />Automation PRs</span>
        <span class="key"><i class="sw neutral" aria-hidden="true" />Issues &amp; main PRs</span>
      </p>
    </figure>

    <dl class="extras">
      <div
        v-for="(item, index) in alsoHandled"
        :key="item.label"
        class="extra deck-rise"
        :style="{ '--i': index * 0.25 + 0.5 }"
      >
        <dt class="deck-eyebrow">
          {{ item.label }}
        </dt>
        <dd class="m-0">
          <DeckStat size="md" :value="number.format(item.value)" owner="factory" />
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.schedule {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(360px, 0.75fr);
  align-items: center;
  gap: var(--deck-s-8);
  width: 100%;
}

.sources {
  display: grid;
  gap: var(--deck-s-4);
}

.source {
  display: grid;
  grid-template-columns: 350px minmax(0, 1fr) 96px;
  align-items: center;
  gap: var(--deck-s-5);
}

.source strong {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 500;
  line-height: 1.2;
}

.source .deck-fig {
  font-size: var(--deck-fs-lead);
  text-align: right;
}

.source :deep(.cell-bar) {
  --cell-h: 24px;
  --cell-gap: 5px;
}

.legend {
  display: flex;
  gap: var(--deck-s-6);
  margin-top: var(--deck-s-6);
}

.key {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
}

.sw {
  display: block;
  width: 14px;
  height: 14px;
}

.sw.neutral {
  background: var(--ui-text-toned);
}

.extras {
  display: grid;
  gap: var(--deck-s-6);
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

.extra :deep(.deck-fig) {
  color: var(--deck-factory);
}
</style>
