<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'make sure PRs are always merge ready',
  layout: 'hero',
  chapter: 'How',
})
</script>

<template>
  <div class="prompt deck-rise">
    <span class="chevron" aria-hidden="true">❯</span>
    <div class="lines">
      <p class="ask">
        make sure PRs are always merge ready
      </p>
      <p class="detail">
        (fix ci, resolve comments, etc)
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
  font-size: 64px;
  font-weight: 700;
  line-height: 1.2;
}

.lines {
  display: grid;
  gap: var(--deck-s-3);
}

.ask {
  font-size: 64px;
  font-weight: 500;
  line-height: 1.2;
}

.detail {
  color: var(--ui-text-toned);
  font-size: 48px;
  font-weight: 400;
  line-height: 1.25;
}

.punch {
  margin-top: var(--deck-s-5);
  font-size: 72px;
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
