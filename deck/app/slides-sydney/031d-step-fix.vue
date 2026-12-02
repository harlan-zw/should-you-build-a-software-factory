<script setup lang="ts">
import { defineSlide } from '#imports'

/** What Review found goes to Repair, then back to Review, up to three rounds (repair-rounds.ts in harlan-agent-kit). */
const loop = [
  { label: 'Problem found', icon: 'i-lucide-scan-search' },
  { label: 'Agent fixes it', icon: 'i-lucide-wrench' },
  { label: 'Review again', icon: 'i-lucide-refresh-cw' },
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
    <div class="loop deck-rise">
      <ol class="steps">
        <template v-for="(step, index) in loop" :key="step.label">
          <li v-if="index" class="link" aria-hidden="true">
            <DeckFlowLink />
          </li>
          <li class="step deck-panel">
            <UIcon :name="step.icon" class="step-icon" aria-hidden="true" />
            {{ step.label }}
          </li>
        </template>
        <li class="link" aria-hidden="true">
          <DeckFlowLink />
        </li>
        <li class="step ready deck-panel">
          <UIcon name="i-lucide-circle-check" class="step-icon" aria-hidden="true" />
          Ready
        </li>
      </ol>
      <p class="rounds">
        <UIcon name="i-lucide-repeat" aria-hidden="true" />
        Up to 3 rounds
      </p>
    </div>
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
