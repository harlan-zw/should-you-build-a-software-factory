<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

defineSlide({
  title: 'Out of credits. Again.',
  layout: 'hero',
  chapter: 'What it cost',
  clicks: 1,
  notes: `10:25 → 11:00

Say the line. Click once for the question, then hand it to the room.

Say
Then I ran out of credits again. This time it was Codex. The factory can switch which agent it uses, so I switched it to another one and it kept running. But it made me ask: am I getting the full value out of this?

[click]
Are the bugs it finds really catastrophic, or can I live with them?

You've already answered that on your phones.`,
})
</script>

<template>
  <div class="credits">
    <p class="line deck-rise">
      Out of credits. Again.
    </p>
    <div class="state deck-rise" :style="{ '--i': 1 }">
      <DeckStat class="zero" size="xl" value="0" owner="neutral">
        Codex credits left
      </DeckStat>
      <p class="question" data-owner="human" :data-on="click >= 1 || undefined" :aria-hidden="click < 1">
        Catastrophic, or can I live with them?
      </p>
    </div>
  </div>
</template>

<style scoped>
.credits {
  display: grid;
  gap: var(--deck-s-8);
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.state {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: end;
  gap: var(--deck-s-8);
}

.zero :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

/* The question only I can answer, so it is amber. It keeps its space before the click. */
.question {
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
  color: var(--tone);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
  text-wrap: balance;
  visibility: hidden;
}

.question[data-on] {
  visibility: visible;
  animation: deck-fade 400ms ease-out both;
}
</style>
