<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

defineSlide({
  title: 'A software factory buys back your attention',
  layout: 'hero',
  chapter: 'Why',
  clicks: 1,
  notes: `0:25 → 0:45

My definition. Say the first line, pause, then click for how.

Say
So what is a software factory? Here's my definition. A software factory buys back your attention. Each layer of abstraction takes a bit of load off your head.
[click] Find what takes your attention, and make it take less. That's it. That's why anyone can build one.

If asked
It doesn't need agents running on a server. A skill you run by hand already takes some attention back. The factory is where those layers end up running without you.`,
})
</script>

<template>
  <div class="definition">
    <p class="line deck-rise">
      A software factory buys back your <em data-owner="human">attention</em>.
    </p>
    <p class="how" :data-on="click >= 1 || undefined" :aria-hidden="click < 1">
      Find what takes it. Make it take less.
    </p>
  </div>
</template>

<style scoped>
.definition {
  display: grid;
  gap: var(--deck-s-6);
  max-width: 1500px;
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.02;
}

.line em {
  color: var(--tone);
  font-style: normal;
}

.how {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
  opacity: 0;
  translate: 0 var(--deck-s-3);
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.how[data-on] {
  opacity: 1;
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .how {
    transition: none;
  }
}
</style>
