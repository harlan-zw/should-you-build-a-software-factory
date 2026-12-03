<script setup lang="ts">
import { defineSlide } from '#imports'
import series from '../../../data/github/title-terrain.json'

/**
 * The close bookends the title: the same skyline from the same data, with the amber cell on its summit.
 * The talk opened on "You are the software factory" and "you must automate yourself"; it closes on that line.
 */
const factoryRepo = 'https://github.com/harlan-zw/harlan-agent-kit/tree/main/packages/harlan-github-agent'

defineSlide({
  title: 'Automate yourself.',
  layout: 'hero',
})
</script>

<template>
  <DeckSkyline class="absolute inset-0" :series="series" />
  <div class="close">
    <div class="lead">
      <DeckHeading size="xl">
        Automate <span class="you">yourself</span>.
      </DeckHeading>
      <div class="speaker deck-rise" :style="{ '--i': 2 }">
        <img src="/harlan.png" alt="" width="112" height="112">
        <div>
          <p class="deck-card-title">
            Harlan Wilton
          </p>
          <p class="deck-label">
            Open-source developer · Nuxt core team
          </p>
        </div>
      </div>
      <div class="reach deck-rise" :style="{ '--i': 3 }">
        <ul class="links">
          <li>
            <a :href="factoryRepo" target="_blank" rel="noopener noreferrer"><DeckChip mono>github.com/harlan-zw/harlan-agent-kit</DeckChip></a>
          </li>
          <li>
            <a href="https://harlanzw.com/" target="_blank" rel="noopener noreferrer"><DeckChip mono>harlanzw.com</DeckChip></a>
          </li>
          <li>
            <a href="https://bsky.app/profile/harlanzw.com" target="_blank" rel="noopener noreferrer"><DeckChip mono>Bluesky · @harlanzw.com</DeckChip></a>
          </li>
          <li>
            <a href="https://x.com/harlan_zw" target="_blank" rel="noopener noreferrer"><DeckChip mono>X · @harlan_zw</DeckChip></a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.close {
  position: relative;
  z-index: 1;
  display: grid;
  margin-bottom: auto;
  padding-top: var(--deck-s-6);
}

.lead {
  display: grid;
  gap: var(--deck-s-6);
}

.lead :deep(.deck-head) {
  margin-bottom: 0;
}

.you {
  color: var(--deck-human);
}

.speaker {
  display: flex;
  align-items: center;
  gap: var(--deck-s-5);
}

.speaker img {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  object-fit: cover;
}

.speaker .deck-card-title {
  font-size: var(--deck-fs-card);
}

.reach {
  display: flex;
  align-items: center;
  gap: var(--deck-s-5);
}

.links {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-2);
}

.links a {
  text-decoration: none;
}

/* Links have no owner, so the chip drops its owner swatch. */
.links :deep(.chip) {
  padding-left: var(--deck-s-3);
}

.links :deep(.swatch) {
  display: none;
}
</style>
