<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import routines from '../../../data/trees/today/.github/routines.yml?raw'

const schedule = routines.split('\n').slice(9).join('\n')
const sources = snapshot.mergedBySource
const merged = snapshot.pullRequests.merged
const fromRoutines = sources.filter(source => source.routine).reduce((sum, source) => sum + source.merged, 0)
const max = Math.max(...sources.map(source => source.merged))

defineSlide({
  title: '379 of 547 merges started on a schedule',
  chapter: 'So what',
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ fromRoutines }}</em> of {{ merged }} merges started on a schedule
  </DeckHeading>
  <div class="schedule">
    <figure class="m-0 min-w-0 deck-rise">
      <ul class="sources">
        <li v-for="source in sources" :key="source.source" class="source">
          <span class="min-w-0">
            <strong>{{ source.label }}</strong>
            <span class="deck-source block truncate">{{ source.detail }}</span>
          </span>
          <DeckCellBar :value="source.merged" :max="max" :cells="16" :owner="source.routine ? 'factory' : 'neutral'" :label="`${source.label}: ${source.merged} merges`" />
          <b class="deck-fig">{{ source.merged }}</b>
        </li>
      </ul>
      <p class="legend">
        <DeckChip owner="factory">
          Scheduled job
        </DeckChip>
        <DeckChip owner="neutral">
          GitHub or repair
        </DeckChip>
      </p>
    </figure>
    <div class="side deck-rise" :style="{ '--i': 1 }">
      <p class="deck-label">
        Daily check · <span class="time">08:40</span> Sydney
      </p>
      <DeckSnippet :code="schedule" lang="yaml" path=".github/routines.yml" :start-line="10" :focus="[14, 16]" caption="Saved schedule for a daily check" />
      <p class="deck-label">
        CI review filed
        <a href="https://github.com/harlan-zw/unlighthouse/issues/456" target="_blank" rel="noopener noreferrer" class="deck-link">Unlighthouse #456</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.schedule {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-8);
}

.caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--deck-s-4);
}

.sources {
  display: grid;
  gap: var(--deck-s-3);
}

.source {
  display: grid;
  grid-template-columns: 330px minmax(0, 1fr) 96px;
  align-items: center;
  gap: var(--deck-s-4);
}

.source strong {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-small);
  line-height: 1.2;
}

.source .deck-fig {
  font-size: var(--deck-fs-lead);
  text-align: right;
}

.source :deep(.cell-bar) {
  --cell-h: 22px;
  --cell-gap: 5px;
}

.legend {
  display: flex;
  gap: var(--deck-s-4);
  margin-top: var(--deck-s-4);
}

.side {
  display: grid;
  gap: var(--deck-s-4);
}

.time {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
}

.schedule :deep(pre) {
  font-size: var(--deck-fs-meta);
}
</style>
