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
  title: 'So automate more of you',
  chapter: 'Why',
  clicks: 3,
  notes: `0:35 → 0:55

The explainer for "You are the software factory". The bar is my attention on one chore. Click three times: two layers, then the punchline. No numbers: it is the shape, not a measurement.

Say
So the goal is to automate more of you. Anything that makes you more efficient with agents, and buys back some of your attention, is a win. Telling an agent still takes most of it.
[click] Turn it into a skill, and it takes less.
[click] Automate it, and you barely think about it.
[click] You get more efficient, and you deliver shareholder value. Even if, like me, you have no shareholders.`,
})
</script>

<template>
  <DeckHeading size="md">
    So automate more of <em class="accent" data-owner="human">you</em>.
  </DeckHeading>
  <ul class="layers">
    <li v-for="(layer, index) in layers" :key="layer.label" class="layer" :data-on="index <= click || undefined">
      <span class="label">{{ layer.label }}</span>
      <DeckCellBar class="bar" owner="human" :value="layer.attention" :max="cells" :cells :label="`${layer.label}: ${layer.attention} of ${cells} cells of attention`" />
    </li>
  </ul>
  <p class="value" :data-on="click >= 3 || undefined" :aria-hidden="click < 3">
    Be more efficient. Deliver shareholder value.
  </p>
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

.layer[data-on],
.value[data-on] {
  opacity: 1;
  translate: 0 0;
}

.value {
  margin-top: var(--deck-s-8);
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  opacity: 0;
  translate: 0 var(--deck-s-3);
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.label {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
}

@media (prefers-reduced-motion: reduce) {
  .layer,
  .value {
    transition: none;
  }
}
</style>
