<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I built one. It started when I ran out of credits.',
  layout: 'hero',
  chapter: 'Out of credits',
  notes: `0:20 → 0:35

Say the first line. Pause. Then the second line, slower.

Say
I built one. It started when I ran out of credits.`,
})
</script>

<template>
  <div class="opening">
    <p class="line deck-rise">
      I built one.
    </p>
    <p class="line second deck-rise" :style="{ '--i': 1 }">
      It started when I ran out of credits.
    </p>
  </div>
</template>

<style scoped>
.opening {
  display: grid;
  gap: var(--deck-s-6);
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

.second {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-stat);
  line-height: 1.1;
}
</style>
