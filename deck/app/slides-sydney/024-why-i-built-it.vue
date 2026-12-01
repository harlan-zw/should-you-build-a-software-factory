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
    <p class="goal fast deck-rise" :style="{ '--i': 1 }">
      ship quicker
    </p>
    <p class="goal sure deck-rise" :style="{ '--i': 2 }">
      and more confidently.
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
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

/* Speed is what the factory delivers: violet. Confidence is mine: amber. */
.fast {
  color: var(--deck-factory);
}

.sure {
  color: var(--deck-human);
}
</style>
