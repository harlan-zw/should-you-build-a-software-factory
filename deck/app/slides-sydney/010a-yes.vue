<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

defineSlide({
  title: 'Yes.',
  layout: 'hero',
  chapter: 'Why',
  clicks: 1,
  notes: `0:15 → 0:25

Answer the title straight away. Pause on "Yes." Click for the turn.

Say
Should you build a software factory? Yes.
[click] If you do it right. And doing it right is the rest of this talk.`,
})
</script>

<template>
  <div class="answer">
    <p class="yes deck-rise">
      Yes.
    </p>
    <p class="turn" :data-on="click >= 1 || undefined" :aria-hidden="click < 1">
      If you do it right.
    </p>
  </div>
</template>

<style scoped>
.answer {
  display: grid;
  gap: var(--deck-s-5);
}

.yes {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.turn {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
  opacity: 0;
  translate: 0 var(--deck-s-3);
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.turn[data-on] {
  opacity: 1;
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .turn {
    transition: none;
  }
}
</style>
