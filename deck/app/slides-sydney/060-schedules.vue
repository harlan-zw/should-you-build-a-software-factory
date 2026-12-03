<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'
import routines from '../../../data/trees/today/.github/routines.yml?raw'

const schedule = routines.split('\n').slice(9).join('\n')
const sources = snapshot.mergedBySource
const merged = snapshot.pullRequests.merged
const fromRoutines = sources.filter(source => source.routine).reduce((sum, source) => sum + source.merged, 0)
const max = Math.max(...sources.map(source => source.merged))

defineSlide({
  title: '367 of 531 merges started on a schedule',
  chapter: 'Moving the money',
  notes: `12:00 → 12:45

Point to the violet rows, then the grey ones. Finish on the CI review issue.

Say
I built this for the issue queue. Most of what merged never started as a GitHub issue. Three hundred and sixty-seven of the five hundred and thirty-one merges started from a scheduled check. The daily check-in runs at eight forty Sydney time and reads site health and Sentry errors. Propose means a finding can become work in GitHub. CI review filed the Unlighthouse issue you saw earlier. So the cheap jobs found most of the work. Now let's see where you put the money.

If asked
GitHub issues gave 105 merges: 52 I filed, 46 from other people, and 7 the agent filed. 59 more repaired a broken main branch before other work. Sentry ran as its own routine before it moved into the daily check-in. From 15 August to 23 November, routines ran 1,606 times and proposed 540 candidate issues. Report mode records findings without opening work. The controller supports Codex and OpenCode. Leaving it for months is a design goal.

Sources
data/factory/agent-2026-11-24.json and EVIDENCE.md. Journal candidates matched to merged PRs.
https://github.com/harlan-zw/harlan-agent-kit/blob/main/.github/routines.yml
https://github.com/harlan-zw/unlighthouse/issues/456`,
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ fromRoutines }}</em> of {{ merged }} merges started on a schedule
  </DeckHeading>
  <div class="schedule">
    <figure class="m-0 min-w-0 deck-rise">
      <figcaption class="mb-6 flex items-baseline justify-between">
        <span class="deck-label">Where each merged PR started</span>
        <span class="deck-source">15 Aug to 23 Nov 2026</span>
      </figcaption>
      <ul class="grid gap-3">
        <li v-for="(source, index) in sources" :key="source.source" class="source" :data-routine="source.routine || undefined">
          <span class="min-w-0">
            <strong>{{ source.label }}</strong>
            <span class="deck-source block truncate">{{ source.detail }}</span>
          </span>
          <span class="deck-bar" aria-hidden="true">
            <span class="deck-grow" :style="{ 'width': `${source.merged / max * 100}%`, '--i': index }" />
          </span>
          <b class="deck-num text-right text-[36px]">{{ source.merged }}</b>
        </li>
      </ul>
      <p class="legend deck-source">
        <span><i data-routine /> Scheduled routine</span>
        <span><i /> GitHub or repair</span>
      </p>
    </figure>
    <div class="grid gap-5 deck-rise" :style="{ '--i': 1 }">
      <p class="deck-label">
        Daily check-in · <span class="deck-num text-[30px] text-[var(--deck-factory)]">08:40</span> Sydney
      </p>
      <DeckSnippet :code="schedule" lang="yaml" path=".github/routines.yml" :start-line="10" :focus="[14, 16]" caption="Saved schedule for a daily check-in in propose mode" />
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
  gap: 80px;
}

.source {
  display: grid;
  grid-template-columns: 330px minmax(0, 1fr) 72px;
  align-items: center;
  gap: 20px;
}

.source strong {
  color: var(--ui-text-highlighted);
  font-size: 28px;
  line-height: 1.2;
}

.source .deck-bar > span {
  background: var(--ui-color-neutral-500);
}

.source[data-routine] .deck-bar > span {
  background: var(--deck-factory);
}

.schedule :deep(pre) {
  font-size: 24px;
}

.legend {
  display: flex;
  gap: 32px;
  margin-top: 20px;
}

.legend span {
  display: flex;
  align-items: center;
  gap: 10px;
}

.legend i {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: var(--ui-color-neutral-500);
}

.legend i[data-routine] {
  background: var(--deck-factory);
}
</style>
