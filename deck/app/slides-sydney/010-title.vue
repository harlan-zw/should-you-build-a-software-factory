<script setup lang="ts">
import { defineSlide } from '#imports'
import series from '../../../data/github/title-terrain.json'

defineSlide({
  title: 'Should You Build a Software Factory? Tales from an Open-Source Maintainer',
  layout: 'hero',
  notes: `0:00 → 0:20

Ask the title question. Pause. Go straight to the next slide for the hook.

Say
Should you build a software factory? I built one. It turned out to be a question about money.`,
})
</script>

<template>
  <DeckRidge :series="series" sun="dusk" :ridges="4" :columns="96" :height="900" fill />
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
</template>

<style scoped>
.lockup {
  position: relative;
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
}
</style>
