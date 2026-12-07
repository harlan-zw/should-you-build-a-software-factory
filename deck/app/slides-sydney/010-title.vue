<script setup lang="ts">
import type { useLiveDeck } from '~/composables/useLiveDeck'
import { computed, inject } from 'vue'
import { defineSlide } from '#imports'
import series from '../../../data/github/title-terrain.json'

const liveQrSrc = '/live-qr.svg?v=2'
const live = inject<ReturnType<typeof useLiveDeck> | null>('deck:live', null)
const viewers = computed(() => live?.state.value.viewers ?? 0)

defineSlide({
  title: 'Should You Build a Software Factory? Tales from an Open-Source Maintainer',
  layout: 'hero',
})
</script>

<template>
  <DeckAtmosphere palette="dusk" edge="top" intensity="ambient" />
  <DeckSkyline class="absolute inset-0" :series="series" />
  <div class="lockup">
    <DeckHeading size="xl">
      Should You Build a<br>Software Factory?
    </DeckHeading>
    <p class="sub deck-rise" :style="{ '--i': 1 }">
      Tales from an Open-Source Maintainer
    </p>
    <div class="byline deck-rise" :style="{ '--i': 2 }">
      <img src="/harlan.png" alt="" width="64" height="64">
      <p>Harlan Wilton · AI Engineer Sydney</p>
    </div>
  </div>

  <NuxtLink to="/live" class="join-card deck-panel deck-rise" :style="{ '--i': 3 }" aria-label="Scan QR code to follow slides live, react, and open talk links">
    <img :src="liveQrSrc" alt="QR code for live slides, reactions, and links" width="176" height="176" class="join-qr">
    <span class="join-kicker">
      <span class="join-dot" aria-hidden="true" />
      <span>Follow live</span>
      <span v-if="viewers > 0" class="join-live">· {{ viewers }}</span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.lockup {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: start;
  margin-bottom: var(--deck-s-8);
}

.lockup :deep(.deck-head) {
  margin-bottom: var(--deck-s-4);
}

.sub {
  color: var(--ui-text-muted);
  font-size: var(--deck-fs-lead);
  line-height: 1.2;
}

.byline {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  margin-top: var(--deck-s-7);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-small);
}

.byline img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: var(--elevation-flat);
}

.join-card {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 14px 14px 12px;
  border-color: var(--ui-border-accented);
  background: color-mix(in oklab, var(--ui-bg) 82%, transparent);
  backdrop-filter: blur(8px);
  text-decoration: none;
}

.join-qr {
  display: block;
  width: 176px;
  height: 176px;
  padding: 5px;
  border-radius: 10px;
  background: #f4f4f5;
}

.join-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;
}

.join-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--deck-pass);
}

.join-live {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 15px;
}
</style>
