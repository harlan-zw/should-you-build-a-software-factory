<script setup lang="ts">
import { defineSlide } from '#imports'

const installedGiB = 60
const limitsGiB = 164
const overGiB = limitsGiB - installedGiB
const workflow = '      max-parallel: 1\n      matrix:'

defineSlide({
  title: 'The runner ran out of memory',
  chapter: 'Spare',
  loop: 'factory',
  notes: `Spare. Cut from the main run on 1 December 2026. Kept for its visual.

Point to configured limits and installed RAM. Then read max-parallel.

Say
The earlier runner had sixty gibibytes of RAM. Container ceilings added up to a hundred and sixty-four. Two heavy builds peaked together and the host ran out of memory.

Now I run one heavy build at a time. The runner also checks available memory before it accepts more work.

Hardware and CI have meters. Quantifying whether the work itself pays back is harder.

If asked
The recorded Nuxt SEO deploy peak was 10.7 GiB. The chart shows configured limits and installed RAM.

Source
EVIDENCE.md E14. Nuxt SEO #753, lines 117–118.`,
})
</script>

<template>
  <DeckHeading size="md">
    The runner ran out of memory
  </DeckHeading>
  <div class="grid gap-16">
    <figure class="m-0 deck-rise" aria-label="The earlier CI runner had 60 GiB installed. Container limits added up to 164 GiB.">
      <figcaption class="mb-8 flex items-baseline justify-between">
        <span class="deck-label">Memory on the earlier CI runner</span>
        <span class="deck-source">Configured container limits against installed RAM</span>
      </figcaption>
      <div class="memory" aria-hidden="true">
        <span class="installed deck-grow" :style="{ width: `${installedGiB / limitsGiB * 100}%` }">
          <b class="deck-num">{{ installedGiB }} GiB</b>
          <span>installed RAM</span>
        </span>
        <span class="over deck-grow" :style="{ 'width': `${overGiB / limitsGiB * 100}%`, '--i': 3 }">
          <b class="deck-num">+{{ overGiB }} GiB</b>
          <span>promised to containers, not installed</span>
        </span>
      </div>
      <div class="scale deck-axis" aria-hidden="true">
        <span>0</span>
        <span :style="{ left: `${installedGiB / limitsGiB * 100}%` }">{{ installedGiB }}</span>
        <span class="right-0">{{ limitsGiB }} GiB of limits</span>
      </div>
    </figure>
    <div class="fix deck-rise" :style="{ '--i': 2 }">
      <p class="text-[40px] font-semibold text-highlighted">
        One heavy build at a time
        <span class="deck-label block font-normal">Nuxt SEO PR #753. The runner also checks free memory before it takes a job.</span>
      </p>
      <DeckSnippet :code="workflow" lang="yaml" path=".github/workflows/nuxt-dx-budget.yml" :start-line="117" :focus="[117]" />
    </div>
  </div>
</template>

<style scoped>
.memory {
  display: flex;
  gap: 4px;
  height: 150px;
}

.memory > span {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 0 32px;
  border-radius: 14px;
  color: var(--ui-text-toned);
  font-size: 26px;
  line-height: 1.2;
  transform-origin: left;
}

.memory b {
  font-size: 52px;
}

.installed {
  background: color-mix(in oklab, var(--deck-factory) 30%, transparent);
  box-shadow: inset 0 0 0 2px var(--deck-factory);
}

.installed b {
  color: var(--ui-text-highlighted);
}

.over {
  background:
    repeating-linear-gradient(135deg, color-mix(in oklab, var(--deck-fail) 22%, transparent) 0 14px, transparent 14px 28px),
    color-mix(in oklab, var(--deck-fail) 8%, transparent);
  box-shadow: inset 0 0 0 2px color-mix(in oklab, var(--deck-fail) 70%, transparent);
}

.over b {
  color: var(--deck-fail);
}

.scale {
  position: relative;
  height: 32px;
  margin-top: 14px;
}

.scale span {
  position: absolute;
  top: 0;
}

.scale span:nth-child(2) {
  transform: translateX(-50%);
}

.fix {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
}
</style>
