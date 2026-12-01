<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I kept telling agents the same thing',
  layout: 'hero',
  chapter: 'Out of credits',
  notes: `0:35 → 1:00

Say the line while the echoes fade in. Then the credits beat, plainly. It sets up "Out of credits. Again." later.

Say
I was spending a lot of time telling agents to do the same thing, over and over. And I had just run out of free CodeRabbit credits. I had PRs I wasn't confident in.`,
})
</script>

<template>
  <div class="same">
    <p class="line deck-rise">
      I kept telling agents
    </p>
    <p class="line said deck-rise" :style="{ '--i': 1 }">
      the same thing.
    </p>
    <p v-for="echo in 3" :key="echo" class="line said echo deck-fade" :style="{ '--i': echo + 1, '--fade': 1 - echo * 0.28 }" aria-hidden="true">
      the same thing.
    </p>
  </div>
</template>

<style scoped>
.same {
  display: grid;
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
}

/* My attention, spent on the same request again and again: amber, fading as it repeats. */
.said {
  color: var(--deck-human);
}

.echo {
  opacity: var(--fade);
}
</style>
