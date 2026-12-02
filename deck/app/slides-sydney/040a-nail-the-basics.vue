<script setup lang="ts">
import type { LadderStep } from '~/components/LadderMark.vue'
import { defineSlide } from '#imports'

/** The ladder each chore climbed. The next slide puts real dates on it (EVIDENCE.md E33). */
const steps: { step: LadderStep, title: string }[] = [
  { step: 'tell', title: 'Know what to ask for' },
  { step: 'skill', title: 'Make it a skill' },
  { step: 'code', title: 'Wrap it in code' },
  { step: 'auto', title: 'Automate it' },
]

defineSlide({
  title: 'Nail the basics first',
  chapter: 'Learnings',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Nail the basics first
  </DeckHeading>
  <ol class="ladder">
    <template v-for="(item, index) in steps" :key="item.step">
      <li v-if="index" class="link deck-fade" :style="{ '--i': index }" aria-hidden="true">
        <DeckFlowLink />
      </li>
      <li class="step deck-panel deck-rise" :style="{ '--i': index }">
        <LadderMark :step="item.step" :size="44" />
        <span>{{ item.title }}</span>
      </li>
    </template>
  </ol>
</template>

<style scoped>
.ladder {
  display: flex;
  align-items: stretch;
  justify-content: center;
  gap: var(--deck-s-3);
  margin-top: var(--deck-s-9, 120px);
}

.link {
  display: flex;
  align-items: center;
}

.step {
  display: grid;
  flex: 1 1 0;
  align-content: start;
  justify-items: start;
  gap: var(--deck-s-5);
  padding: var(--deck-s-6) var(--deck-s-5);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  white-space: nowrap;
  font-weight: var(--wght-title);
  line-height: 1.05;
}
</style>
