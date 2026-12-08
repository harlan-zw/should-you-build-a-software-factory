<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/**
 * The callback to the opening: the title's question gets crossed out on a click and replaced
 * with the answer the talk actually gives.
 */
defineSlide({
  title: 'Automate the factory you already are.',
  layout: 'hero',
  chapter: 'What next?',
  clicks: 2,
})
</script>

<template>
  <DeckAtmosphere palette="dawn" edge="bottom-right" intensity="ambient" :active="click >= 1" />
  <div class="callback">
    <p class="ask deck-rise" :data-struck="click >= 1 || undefined">
      <span>Should you build a software factory?</span>
    </p>
    <p class="line" :data-on="click >= 1 || undefined">
      Automate the factory <em data-owner="human">you already are</em>.
    </p>
    <p class="coda" :data-on="click >= 2 || undefined">
      Automate an agent to do <em data-owner="factory">the boring work</em> you don't want to do.
    </p>
  </div>
</template>

<style scoped>
.callback {
  display: grid;
  gap: var(--deck-s-5);
}

.ask {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
}

/* The question is struck through by a flat amber line drawn over it: my edit to the title. */
.ask span {
  position: relative;
  transition: color 0.4s ease;
}

.ask span::after {
  position: absolute;
  top: 52%;
  left: 0;
  width: 0;
  height: 6px;
  background: var(--deck-human);
  content: '';
  transition: width 0.5s steps(8);
}

.ask[data-struck] {
  color: var(--ui-text-dimmed);
}

.ask[data-struck] span::after {
  width: 100%;
}

.line,
.coda {
  opacity: 0;
  translate: 0 var(--deck-s-3);
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.line[data-on],
.coda[data-on] {
  opacity: 1;
  translate: 0 0;
}

.coda {
  margin-top: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: 560;
  letter-spacing: var(--tracking-snug);
  line-height: 1.2;
}

.coda em {
  color: var(--tone);
  font-style: normal;
}

@media (prefers-reduced-motion: reduce) {
  .line,
  .coda,
  .ask span,
  .ask span::after {
    transition: none;
  }
}

.line em {
  color: var(--tone);
  font-style: normal;
}
</style>
