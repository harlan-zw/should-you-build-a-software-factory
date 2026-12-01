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
  chapter: 'The factory',
  notes: `8:20 → 9:10

Point to the violet rows, then the grey ones. Finish on the CI review issue.

Say
This was the surprise. I built this for the issue queue. Most of what merged never started as a GitHub issue. Three hundred and seventy-nine of the five hundred and forty-seven merges started from a scheduled check I set up once. GitHub issues gave a hundred and seven. The daily check-in runs at eight forty Sydney time and reads site health and Sentry errors. Propose means a finding can become work in GitHub. CI review files issues too, like this Unlighthouse one. The cheap jobs found most of the work. The expensive gate did not. So what was that work worth?

If asked
GitHub issues gave 107 merges: 53 I filed, 47 from other people, and 7 the agent filed. 61 more repaired a broken main branch before other work. Sentry ran as its own routine before it moved into the daily check-in. From 15 August to 29 November, routines ran 1,708 times and proposed 573 candidate issues. Report mode records findings without opening work. The controller supports Codex and OpenCode. Leaving it for months is a design goal.

Sources
data/factory/agent-2026-11-30.json and EVIDENCE.md E22. Journal candidates matched to merged PRs.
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
      <figcaption class="caption">
        <span class="deck-eyebrow">Where each merged PR started</span>
        <span class="deck-source">15 Aug to 29 Nov 2026</span>
      </figcaption>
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
          Scheduled routine
        </DeckChip>
        <DeckChip owner="neutral">
          GitHub or repair
        </DeckChip>
      </p>
    </figure>
    <div class="side deck-rise" :style="{ '--i': 1 }">
      <p class="deck-label">
        Daily check-in · <span class="time">08:40</span> Sydney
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
