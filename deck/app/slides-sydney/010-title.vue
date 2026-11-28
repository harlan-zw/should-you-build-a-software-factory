<script setup lang="ts">
import { defineSlide } from '#imports'
import series from '../../../data/github/title-terrain.json'

defineSlide({
  title: 'Should You Build a Software Factory? Tales from an Open-Source Maintainer',
  layout: 'hero',
  notes: `0:00 → 0:20

Ask the title question. Pause, then say the second line.

Say
Should you build a software factory? Well, I did. I wanted to open GitHub and get straight to deciding what should merge.`,
})
</script>

<template>
  <UiRangeTerrain class="absolute inset-0" :series="series" sun="dusk" :ridges="4" :columns="96" :height="900" :animate="false" fill />
  <div class="relative -translate-y-12">
    <DeckHeading>
      Should You Build a<br>Software Factory?
    </DeckHeading>
    <p class="deck-rise -mt-4 text-[48px] text-muted" :style="{ '--i': 1 }">
      Tales from an Open-Source Maintainer
    </p>
    <div class="deck-rise mt-12 flex items-center gap-6 text-[30px]" :style="{ '--i': 2 }">
      <img src="/harlan.png" alt="" class="size-16 rounded-full">
      <p>Harlan Wilton · AI Engineer Sydney</p>
    </div>
  </div>
</template>
