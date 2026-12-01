<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const factoryRepo = 'https://github.com/harlan-zw/harlan-agent-kit/tree/main/packages/harlan-github-agent'
const opened = snapshot.days.map(day => day.opened)

defineSlide({
  title: 'Anyone can build a software factory. Only you can build yours.',
  layout: 'hero',
  notes: `16:45 → 17:15

Face the audience. Say it. Stop. Leave the QR up so people can photograph it.

Say
Anyone can build a software factory. Only you can build yours.

If asked
The QR takes you to the factory source.

If asked
The ridges are the pull requests the factory opened each day, 15 August to 29 November.`,
})
</script>

<template>
  <UiRangeTerrain class="absolute inset-0 opacity-70" :series="opened" sun="dawn" :ridges="4" :columns="96" :height="420" :animate="false" fill />
  <div class="close">
    <div class="lead">
      <DeckHeading>
        Anyone can build a software factory.<br><em>Only you can build yours.</em>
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
      <ul class="links deck-rise" :style="{ '--i': 3 }">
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
    <figure class="source deck-rise" :style="{ '--i': 3 }">
      <DeckQr src="/sources/sydney/factory-repo-qr.svg" alt="QR code for the Harlan GitHub Agent source on GitHub" :size="320" :href="factoryRepo" :invert="false" />
      <figcaption>
        <span class="deck-eyebrow">Harlan GitHub Agent source</span>
        <span class="deck-source">github.com/harlan-zw/harlan-agent-kit</span>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.close {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-8);
  margin-bottom: 180px;
}

.lead {
  display: grid;
  gap: var(--deck-s-6);
}

.lead :deep(.deck-head) {
  margin-bottom: 0;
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

.links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-3);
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

.source {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-4);
  margin: 0;
}

.source figcaption {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-1);
}

.source .deck-eyebrow {
  color: var(--ui-text-highlighted);
}
</style>
