<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { defineSlide } from '#imports'

/** Two changes spend less on the factory's gate. The third puts live bugs in front of a person first. */
const steps: DeckStep[] = [
  { title: 'More auto-merge', detail: 'For high-confidence work', owner: 'factory' },
  { title: 'Skip Review for low and medium risk', detail: 'Keep the gate where a rollback is expensive', owner: 'factory' },
  { title: 'Live bugs back in', detail: 'Better feedback from production into the factory', owner: 'human' },
]

defineSlide({
  layout: 'hero',
  title: 'It costs more than I can afford',
  chapter: 'Review off',
  notes: `15:05 → 15:35

Say the line, then the three changes, top to bottom.

Say
The factory I built needs more money than I have, so I'll need to rework it. I've run out of credits twice. So the next version spends less. More auto-merge for high-confidence work. Skip Review for low and medium risk PRs. And better feedback from live bugs back into the factory.

So, should you build one?`,
})
</script>

<template>
  <div class="next">
    <p class="line deck-rise">
      It costs more than<br>I can afford.
    </p>
    <p class="sub deck-rise" :style="{ '--i': 1 }">
      So I'm rebuilding it:
    </p>
    <DeckSteps class="steps" :steps direction="row" />
  </div>
</template>

<style scoped>
.next {
  display: grid;
  gap: var(--deck-s-5);
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.02;
}

.sub {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.steps {
  margin-top: var(--deck-s-6);
}
</style>
