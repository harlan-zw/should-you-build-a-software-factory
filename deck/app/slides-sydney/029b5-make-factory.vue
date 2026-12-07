<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'do software factory',
  layout: 'hero',
  chapter: 'How',
})
</script>

<template>
  <DeckAtmosphere palette="twilight" edge="perimeter" intensity="subtle" />
  <div class="prompt deck-rise">
    <span class="chevron" aria-hidden="true">❯</span>
    <div class="lines">
      <p class="ask">
        do software factory
      </p>
      <p class="punch">
        <em data-owner="human">make no mistakes</em><span class="cursor" aria-hidden="true" />
      </p>
    </div>
  </div>
</template>

<style scoped>
.prompt {
  display: flex;
  align-items: flex-start;
  gap: var(--deck-s-5);
  max-width: 1620px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  letter-spacing: -0.02em;
}

.chevron {
  flex: none;
  color: var(--deck-human);
  font-size: 76px;
  font-weight: 700;
  line-height: 1.15;
}

.lines {
  display: grid;
  gap: var(--deck-s-4);
}

.ask {
  font-size: 76px;
  font-weight: 500;
  line-height: 1.15;
}

.punch {
  font-size: 76px;
  font-weight: 600;
  line-height: 1.15;
}

.punch em {
  color: var(--tone);
  font-style: normal;
}

.cursor {
  display: inline-block;
  width: 0.52em;
  height: 0.88em;
  margin-left: 0.14em;
  vertical-align: -0.1em;
  background: var(--deck-human);
  animation: blink 1s steps(2) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .cursor {
    animation: none;
  }
}
</style>
