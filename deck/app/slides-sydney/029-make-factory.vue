<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'make software factory, no mistakes',
  layout: 'hero',
  chapter: 'How',
})
</script>

<template>
  <p class="prompt deck-rise">
    <span class="chevron" aria-hidden="true">❯</span>
    <span class="text">make software factory, <em data-owner="human">no mistakes</em><span class="cursor" aria-hidden="true" /></span>
  </p>
</template>

<style scoped>
.prompt {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-5);
  max-width: 1540px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 88px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.18;
}

.chevron {
  flex: none;
  color: var(--deck-human);
  font-weight: 700;
}

.text em {
  color: var(--tone);
  font-style: normal;
}

.cursor {
  display: inline-block;
  width: 0.55em;
  height: 0.9em;
  margin-left: 0.12em;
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
