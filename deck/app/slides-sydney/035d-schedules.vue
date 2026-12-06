<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const sources = snapshot.mergedBySource
const max = Math.max(...sources.map(source => source.merged))
const routineMerged = sources.filter(source => source.routine).reduce((sum, source) => sum + source.merged, 0)
const totalMerged = sources.reduce((sum, source) => sum + source.merged, 0)
const routineShare = Math.round(routineMerged / totalMerged * 100)

defineSlide({
  title: 'Offloaded maintenance',
  chapter: 'So what',
})
</script>

<template>
  <DeckHeading size="md">
    Offloaded maintenance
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
        <span class="key"><i class="sw deck-tex" data-owner="factory" aria-hidden="true" />Automation</span>
        <span class="key"><i class="sw neutral" aria-hidden="true" />Issues &amp; main</span>
      </p>
    </figure>
    <div class="payoff deck-rise" :style="{ '--i': 1 }">
      <b class="big deck-fig">{{ routineShare }}<small>%</small></b>
      <p class="deck-label">
        {{ routineMerged }} of {{ totalMerged }} from automations
      </p>
    </div>
  </div>
</template>

<style scoped>
.schedule {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) auto;
  align-items: center;
  gap: var(--deck-s-8);
}

.sources {
  display: grid;
  gap: var(--deck-s-4);
}

.source {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr) 90px;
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

.payoff {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-3);
  padding-left: var(--deck-s-8);
  border-left: 1px solid var(--ui-border);
}

.big {
  color: var(--deck-factory);
  font-size: var(--deck-fs-hero);
  line-height: 0.95;
}
</style>
