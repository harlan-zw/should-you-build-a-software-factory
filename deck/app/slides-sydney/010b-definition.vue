<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/**
 * My attention on one chore, as each layer takes a share of it. Illustrative,
 * not measured: no numbers on screen. The rows match "Tell it. Skill it. Automate it."
 */
const cells = 20
const layers = [
  { label: 'Tell an agent', attention: 16 },
  { label: 'Make it a skill', attention: 9 },
  { label: 'Automate it', attention: 3 },
]

defineSlide({
  title: 'Anything that buys back your attention is a win',
  chapter: 'Why',
  clicks: 2,
  notes: `0:35 → 0:55

The bar is my attention on one chore. Click twice: each layer takes some back. No numbers: it is the shape, not a measurement.

Say
So here's my definition. Anything that makes you more efficient with agents, and buys back some of your attention, is a win. Telling an agent still takes most of it.
[click] Turn it into a skill, and it takes less.
[click] Automate it, and you barely think about it. Stack enough of those and you've built a software factory.`,
})
</script>

<template>
  <DeckHeading size="md">
    Anything that buys back your <em class="accent" data-owner="human">attention</em> is a win
  </DeckHeading>
  <ul class="layers">
    <li v-for="(layer, index) in layers" :key="layer.label" class="layer" :data-on="index <= click || undefined">
      <span class="label">{{ layer.label }}</span>
      <DeckCellBar class="bar" owner="human" :value="layer.attention" :max="cells" :cells :label="`${layer.label}: ${layer.attention} of ${cells} cells of attention`" />
    </li>
  </ul>
</template>

<style scoped>
.accent {
  color: var(--tone);
  font-style: normal;
}

.layers {
  display: grid;
  gap: var(--deck-s-7);
  margin-top: var(--deck-s-8);
}

.layer {
  display: grid;
  grid-template-columns: 420px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-6);
  opacity: 0;
  translate: 0 var(--deck-s-3);
  transition: opacity 0.4s ease, translate 0.4s ease;
  --cell-h: 56px;
  --cell-gap: 8px;
}

.layer[data-on] {
  opacity: 1;
  translate: 0 0;
}

.label {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
}

@media (prefers-reduced-motion: reduce) {
  .layer {
    transition: none;
  }
}
</style>
