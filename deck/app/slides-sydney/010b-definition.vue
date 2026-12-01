<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/**
 * My attention on one chore, as each layer takes a share of it. Illustrative,
 * not measured: no numbers on screen. The rows match "Tell it. Skill it. Automate it."
 * The headline stands alone, centred, until the first click.
 */
const cells = 20
const layers = [
  { label: 'Tell an agent', attention: 16 },
  { label: 'Make it a skill', attention: 9 },
  { label: 'Automate it', attention: 3 },
]

defineSlide({
  title: 'We must automate ourselves',
  layout: 'hero',
  chapter: 'Why',
  clicks: 4,
  notes: `0:35 → 0:55

The explainer for "You are the software factory". Say the line, then click through the three layers and the punchline. The bar is my attention on one chore: the shape, not a measurement.

Say
So what are we actually doing? We must automate ourselves. Anything that makes you more efficient with agents, and buys back some of your attention, is a win.
[click] First you tell an agent. That still takes most of your attention.
[click] Turn it into a skill, and it takes less.
[click] Automate it, and you barely think about it.
[click] You get more efficient, and you deliver shareholder value. Even if, like me, you have no shareholders.`,
})
</script>

<template>
  <div class="automate">
    <p class="line">
      We must automate <em data-owner="human">ourselves</em>.
    </p>
    <TransitionGroup name="layer" tag="ul" class="layers">
      <template v-for="(layer, index) in layers" :key="layer.label">
        <li v-if="click > index" class="layer">
          <span class="label">{{ layer.label }}</span>
          <DeckCellBar owner="human" :value="layer.attention" :max="cells" :cells :label="`${layer.label}: ${layer.attention} of ${cells} cells of attention`" />
        </li>
      </template>
    </TransitionGroup>
    <Transition name="layer">
      <p v-if="click >= 4" class="value">
        Be more efficient. Deliver shareholder value.
      </p>
    </Transition>
  </div>
</template>

<style scoped>
.automate {
  display: grid;
  gap: var(--deck-s-7);
  width: 100%;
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

.layers {
  display: grid;
  gap: var(--deck-s-6);
}

.layers:empty {
  display: none;
}

.layer {
  display: grid;
  grid-template-columns: 420px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-6);
  --cell-h: 52px;
  --cell-gap: 8px;
}

.label {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
}

.value {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
}

.layer-enter-active {
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.layer-enter-from {
  opacity: 0;
  translate: 0 var(--deck-s-3);
}

@media (prefers-reduced-motion: reduce) {
  .layer-enter-active {
    transition: none;
  }
}
</style>
