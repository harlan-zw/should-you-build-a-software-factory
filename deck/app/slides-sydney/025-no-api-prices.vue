<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I refuse to pay API prices',
  layout: 'hero',
  chapter: 'Why',
  notes: `2:30 → 2:45

Say it flat. It sets the rule for every dollar figure that follows.

Say
And I refuse to pay API prices. Flat plans only. [your line: which plans you pay for]

If asked
Every dollar figure later in the talk is the API list price of what the factory used, so you can compare jobs. What I actually pay is the flat plans.`,
})
</script>

<template>
  <div class="money">
    <p class="line deck-rise">
      I refuse to pay<br>API prices.
    </p>
    <p class="sub deck-rise" :style="{ '--i': 1 }">
      Flat plans only.
    </p>
  </div>
</template>

<style scoped>
.money {
  display: grid;
  gap: var(--deck-s-5);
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

.sub {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}
</style>
