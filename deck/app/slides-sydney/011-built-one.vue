<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

defineSlide({
  title: 'I tried to automate myself',
  layout: 'hero',
  chapter: 'Why',
  clicks: 1,
  notes: `0:50 → 1:00

This is the name introduction. Say who you are on the first face, then click to the agent. "Tried" is the honest word: it sets up how much iteration it took.

Say
So I tried to automate myself. I'm Harlan Wilton.
[click] And this is the Harlan GitHub Agent: me, automated. Here's why I built it.`,
})
</script>

<template>
  <div class="intro">
    <p class="line deck-rise">
      I tried to automate <em data-owner="human">myself</em>.
    </p>
    <div class="faces">
      <figure class="face deck-rise" data-owner="human" :style="{ '--i': 1 }">
        <img src="/harlan.png" alt="" width="240" height="240">
        <figcaption>Harlan Wilton</figcaption>
      </figure>
      <div class="become" :data-on="click >= 1 || undefined" :aria-hidden="click < 1">
        <span class="arrow" aria-hidden="true">→</span>
        <figure class="face" data-owner="factory">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="240" height="240">
          <figcaption>Harlan GitHub Agent</figcaption>
        </figure>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-8);
  text-align: center;
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.line em {
  color: var(--tone);
  font-style: normal;
}

.faces {
  display: flex;
  align-items: flex-start;
  gap: var(--deck-s-7);
}

.become {
  display: flex;
  align-items: flex-start;
  gap: var(--deck-s-7);
}

.face {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-5);
  margin: 0;
}

.face img {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 6px var(--tone);
}

.face figcaption {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
  white-space: nowrap;
}

/* Sits level with the faces, not the names. */
.arrow {
  height: 220px;
  display: grid;
  place-items: center;
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-stat-lg);
  line-height: 1;
}

/* Space is held before the click, so my face does not jump when the agent arrives. */
.become {
  opacity: 0;
  translate: calc(var(--deck-s-5) * -1) 0;
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.become[data-on] {
  opacity: 1;
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .become {
    transition: none;
  }
}
</style>
