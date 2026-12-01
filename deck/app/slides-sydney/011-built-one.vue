<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'I tried to automate myself',
  layout: 'hero',
  chapter: 'Why',
  notes: `0:50 → 1:00

Say the line plainly. The avatar is the Harlan GitHub Agent: me, automated. "Tried" is the honest word: it sets up how much iteration it took. Pause before the next slide.

Say
So I tried to automate myself. Here's why.`,
})
</script>

<template>
  <p class="line deck-rise">
    I tried to automate <img class="me" src="/sources/sydney/harlan-github-agent.png" alt="myself" width="256" height="256">.
  </p>
</template>

<style scoped>
.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

/* "Myself" is the factory's avatar: me, automated. Sized to the type. */
.me {
  display: inline-block;
  width: 1.05em;
  height: 1.05em;
  vertical-align: -0.18em;
  border-radius: 50%;
  box-shadow: 0 0 0 6px var(--deck-factory);
}
</style>
