<script setup lang="ts">
import type { DeckRailStation } from '~/components/DeckRail.vue'
import { defineSlide } from '#imports'

/**
 * What Review found goes to Repair, then back to Review, up to three rounds (repair-rounds.ts in harlan-agent-kit).
 * The rail is the same as the factory overview: the work item laps the ring once, where Repair hands back to Review.
 */
const rail: DeckRailStation[] = [
  { title: 'Problem found', owner: 'factory' },
  { title: 'Agent fixes it', owner: 'factory', loop: true },
  { title: 'Review again', owner: 'factory' },
  { title: 'Ready', owner: 'human' },
]

defineSlide({
  title: 'Fix, then review again',
  chapter: 'How',
})
</script>

<template>
  <WorkflowStep step="Fix" />
  <DeckHeading size="md">
    Fix, then review again
  </DeckHeading>
  <div class="fix">
    <DeckRail :stations="rail" label="Review finds a problem, an agent fixes it, Review checks again, up to three rounds, then the pull request is ready" />
    <p class="rounds deck-rise" :style="{ '--i': 4 }">
      <UIcon name="i-lucide-repeat" aria-hidden="true" />
      Up to 3 rounds
    </p>
  </div>
</template>

<style scoped>
.fix {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-8);
  margin-top: var(--deck-s-6);
}

.loop {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-5);
}

.steps {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.step {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  padding: var(--deck-s-5) var(--deck-s-6);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  white-space: nowrap;
}

.step-icon {
  width: 36px;
  height: 36px;
  color: var(--deck-factory);
}

.ready .step-icon {
  color: var(--deck-pass);
}

.link {
  display: flex;
}

/* The loop back: Repair and Review repeat until it is clean or the rounds run out. */
.rounds {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
}
</style>
