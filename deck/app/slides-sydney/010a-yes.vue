<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Celebration rain. Spread by index, not Math.random, so server and client render
 * the same. Every beer falls right of the word, so none passes behind "Yes."
 */
const beers = Array.from({ length: 28 }, (_, index) => ({
  left: `${30 + ((index * 37 + 7) % 68)}%`,
  size: `${48 + (index % 4) * 18}px`,
  delay: `-${((index * 0.53) % 4).toFixed(2)}s`,
  duration: `${(3.4 + (index % 5) * 0.6).toFixed(1)}s`,
  spin: `${(index % 2 ? 1 : -1) * (20 + (index % 3) * 25)}deg`,
}))

defineSlide({
  title: 'Yes.',
  layout: 'hero',
  chapter: 'Why',
  notes: `0:15 → 0:25

Answer the title straight away. Let the beers fall, then move on.

Say
Should you build a software factory? Yes.`,
})
</script>

<template>
  <div class="beers" aria-hidden="true">
    <span v-for="(beer, index) in beers" :key="index" class="beer" :style="{ 'left': beer.left, 'fontSize': beer.size, 'animationDelay': beer.delay, 'animationDuration': beer.duration, '--spin': beer.spin }">🍺</span>
  </div>
  <div class="answer">
    <p class="yes deck-rise">
      Yes.
    </p>
  </div>
</template>

<style scoped>
/* Bleeds past the content box to the slide edges; the stage clips it. */
.beers {
  position: absolute;
  inset: -240px -120px -160px;
  overflow: hidden;
  pointer-events: none;
}

.beer {
  position: absolute;
  top: -120px;
  line-height: 1;
  opacity: 0.85;
  animation: rain linear infinite both;
}

@keyframes rain {
  from { transform: translateY(0) rotate(0deg); }
  to { transform: translateY(1480px) rotate(var(--spin)); }
}

.answer {
  position: relative;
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

@media (prefers-reduced-motion: reduce) {
  .beers {
    display: none;
  }
}
</style>
