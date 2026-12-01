<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I built a software factory so I could ship quicker and more confidently.',
  layout: 'hero',
  chapter: 'Out of credits',
  notes: `2:35 → 2:55

Say the line. It turns the problem into the plan for the rest of the talk.

Say
I wanted to stop telling agents to do the obvious parts of my workflow, so I could focus on other work. So I built a software factory: so I could ship quicker and more confidently. It's built around how I work. Yours would look different. Here's the trade I made.`,
})
</script>

<template>
  <div class="why">
    <p class="lead deck-rise">
      I built a software factory so I could
    </p>
    <p class="goal deck-rise" :style="{ '--i': 1 }">
      <span class="mark deck-tex" data-owner="factory" data-d="2" aria-hidden="true" />ship quicker
    </p>
    <p class="goal deck-rise" :style="{ '--i': 2 }">
      <span class="mark" data-owner="human" aria-hidden="true" />and more confidently.
    </p>
  </div>
</template>

<style scoped>
.why {
  display: grid;
  gap: var(--deck-s-2);
}

.lead {
  margin-bottom: var(--deck-s-3);
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.goal {
  display: flex;
  align-items: center;
  gap: var(--deck-s-5);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

/* One small cell per goal: speed is the factory's work (violet texture), confidence is mine (flat amber). */
.mark {
  flex: none;
  width: 0.42em;
  height: 0.42em;
}

.mark[data-owner='human'] {
  background: var(--tone);
}
</style>
