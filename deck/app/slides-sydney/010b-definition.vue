<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

defineSlide({
  title: 'We must automate ourselves',
  layout: 'hero',
  chapter: 'Why',
  clicks: 3,
  notes: `0:35 → 0:50

The explainer for "You are the software factory". Say the first two clicks dead straight, like a CEO at an all-hands. Pause before the last one.

Say
So what are we actually doing? We must automate ourselves. Anything that makes you more efficient with agents, and buys back some of your attention, is a win.
[click] We must be more efficient.
[click] We must deliver shareholder value.
[click] I have no shareholders.`,
})
</script>

<template>
  <div class="automate">
    <p class="line">
      We must automate <em data-owner="human">ourselves</em>.
    </p>
    <div class="musts">
      <Transition name="value">
        <p v-if="click >= 1" class="value">
          We must be more efficient.
        </p>
      </Transition>
      <Transition name="value">
        <p v-if="click >= 2" class="value">
          We must deliver shareholder value.
        </p>
      </Transition>
    </div>
    <Transition name="value">
      <p v-if="click >= 3" class="aside">
        (I have no shareholders.)
      </p>
    </Transition>
  </div>
</template>

<style scoped>
.automate {
  display: grid;
  gap: var(--deck-s-6);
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

.value {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.musts {
  display: grid;
  gap: var(--deck-s-2);
}

/* The undercut: small and plain, so the pause does the work. */
.aside {
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-lead);
}

.value-enter-active {
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.value-enter-from {
  opacity: 0;
  translate: 0 var(--deck-s-3);
}

@media (prefers-reduced-motion: reduce) {
  .value-enter-active {
    transition: none;
  }
}
</style>
