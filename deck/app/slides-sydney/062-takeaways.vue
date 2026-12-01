<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const fromRoutines = snapshot.mergedBySource.filter(source => source.routine).reduce((sum, source) => sum + source.merged, 0)

const verdicts = [
  { title: 'Start with a scheduled task.', detail: 'In a tool you already use, on work where you know a good result.', evidence: `${fromRoutines} of ${snapshot.pullRequests.merged} merges started on a schedule` },
  { title: 'Build around a workflow you trust.', detail: 'When the same handoffs repeat every week.', evidence: 'One Review comment, a person merges' },
  { title: 'Leave room to fix the factory.', detail: 'Keep developer time or an agent slot free for when it breaks.', evidence: 'One rogue night, US$777 of CI' },
]

defineSlide({
  title: 'How I would start',
  chapter: 'Learnings',
  notes: `16:25 → 17:05

Give the verdict in three beats. Each one leans on a learning: schedules, one workflow, room to fix it.

Say
I'd start with a scheduled task in a tool I already use. Pick something I do often enough to know what a good result looks like.

I'd build a factory when I need that work to move through the same handoffs every week. Build around the workflow I already trust.

I'd also keep enough developer time or an agent slot free to fix the factory. The moment it breaks is when I need that capacity.`,
})
</script>

<template>
  <DeckHeading size="md">
    How I'd start
  </DeckHeading>
  <ol class="verdicts">
    <li v-for="(verdict, index) in verdicts" :key="verdict.title" class="verdict deck-panel deck-rise" :style="{ '--i': index }">
      <span class="steps" aria-hidden="true">
        <span v-for="n in verdicts.length" :key="n" class="step" :data-on="n <= index + 1 || undefined" />
      </span>
      <strong class="deck-card-title">{{ verdict.title }}</strong>
      <span class="deck-label">{{ verdict.detail }}</span>
      <span class="evidence deck-source">{{ verdict.evidence }}</span>
    </li>
  </ol>
</template>

<style scoped>
.verdicts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-5);
}

.verdict {
  display: flex;
  flex-direction: column;
  gap: var(--deck-s-4);
  min-height: 520px;
  padding: var(--deck-s-7) var(--deck-s-6);
}

/* Order drawn in ink cells: one cell per verdict, filled up to this one. */
.steps {
  display: flex;
  gap: var(--deck-s-1);
  margin-bottom: var(--deck-s-4);
}

.step {
  width: 28px;
  height: 28px;
  box-shadow: inset 0 0 0 2px var(--ui-border-accented);
}

.step[data-on] {
  background: var(--ui-text-highlighted);
  box-shadow: none;
}

.verdict .deck-card-title {
  font-size: var(--deck-fs-card);
}

.evidence {
  min-height: calc(2 * 1.4em + var(--deck-s-4));
  margin-top: auto;
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}
</style>
