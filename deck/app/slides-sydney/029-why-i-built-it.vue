<script setup lang="ts">
import { defineSlide } from '#imports'

const traits = [
  { label: 'Run locally', icon: 'i-lucide-server' },
  { label: 'Subscription models', icon: 'i-lucide-credit-card' },
  // Same workflow logic locally as the factory runs unattended.
  { label: 'Workflow parity', icon: 'i-lucide-arrow-left-right' },
  { label: 'GitHub source of truth', icon: 'i-simple-icons-github' },
]

defineSlide({
  title: 'Copy CodeRabbit',
  layout: 'hero',
  chapter: 'How',
})
</script>

<template>
  <div class="copy">
    <p class="lead deck-rise">
      Starting point:
    </p>
    <div class="headline deck-rise" :style="{ '--i': 1 }">
      <span>Copy</span>
      <span class="brand">
        <span class="logo-box" aria-hidden="true">
          <UIcon name="i-simple-icons-coderabbit" class="logo" />
        </span>
        CodeRabbit
      </span>
    </div>
    <ul class="traits">
      <li v-for="(trait, index) in traits" :key="trait.label" class="trait deck-panel deck-rise" :style="{ '--i': index + 2 }">
        <UIcon :name="trait.icon" class="icon" aria-hidden="true" />
        <span>{{ trait.label }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.copy {
  display: grid;
  gap: var(--deck-s-5);
  width: 100%;
}

.lead {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.headline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--deck-s-5);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.logo-box {
  display: grid;
  place-items: center;
  width: 0.9em;
  height: 0.9em;
  border-radius: 26px;
  background: #ff570a;
  color: #fff;
}

.logo {
  width: 0.62em;
  height: 0.62em;
}

.traits {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-4);
  margin-top: var(--deck-s-5);
}

.trait {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  padding: var(--deck-s-4) var(--deck-s-6);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1.1;
}

.icon {
  width: 34px;
  height: 34px;
  color: var(--deck-factory);
}
</style>
