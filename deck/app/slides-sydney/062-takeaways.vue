<script setup lang="ts">
import { defineSlide } from '#imports'
/**
 * What I would tell someone starting today, after the lessons and the frontier timeline.
 * The old three cards (scheduled job, trusted workflow, room to fix) are in spare 999e.
 */
const verdicts = [
  { title: 'Use what your tools already ship.', detail: '/ship, /schedule, GitHub Actions. Most of my factory exists off the shelf now.' },
  { title: 'Automate what you already repeat.', detail: 'Prompt it by hand, turn it into a skill, then put it on a schedule.' },
  { title: 'Fix live when you can.', detail: 'Hospitals and banks gate every PR. Most of my repos can ship and fix fast.' },
  { title: 'Leave room to fix the factory.', detail: 'Keep time or an agent slot free for when it breaks.' },
]

defineSlide({
  title: 'How I would start',
  chapter: 'What next?',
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
    </li>
  </ol>
</template>

<style scoped>
.verdicts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-5);
}

.verdict {
  display: flex;
  flex-direction: column;
  gap: var(--deck-s-4);
  min-height: 460px;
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
</style>
