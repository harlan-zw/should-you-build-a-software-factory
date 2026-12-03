<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Constraints',
  chapter: 'How',
})
</script>

<template>
  <DeckHeading size="md">
    Constraints
  </DeckHeading>
  <ol class="constraints">
    <li class="constraint deck-panel deck-rise">
      <UIcon name="i-lucide-wallet" class="icon" aria-hidden="true" />
      <h3 class="name">
        Cheap
      </h3>
    </li>
    <li class="constraint deck-panel deck-rise" :style="{ '--i': 1 }">
      <UIcon name="i-lucide-workflow" class="icon" aria-hidden="true" />
      <h3 class="name">
        Match my workflow
      </h3>
    </li>
    <li class="constraint deck-panel deck-rise" :style="{ '--i': 2 }">
      <UIcon name="i-lucide-shield-check" class="icon" aria-hidden="true" />
      <h3 class="name">
        Secure
      </h3>
    </li>
    <li class="constraint deck-panel deck-rise" :style="{ '--i': 3 }">
      <UIcon name="i-lucide-message-square-off" class="icon" aria-hidden="true" />
      <h3 class="name">
        Doesn't speak for me
      </h3>
    </li>
  </ol>
</template>

<style scoped>
.constraints {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--deck-s-5);
  margin-top: var(--deck-s-5);
}

/* Two by two: an icon and a name per card. I explain each one on stage. */
.constraint {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-content: center;
  align-items: center;
  gap: var(--deck-s-5) var(--deck-s-5);
  min-height: 260px;
  padding: var(--deck-s-7);
}

.icon {
  width: 48px;
  height: 48px;
  color: var(--ui-text-toned);
}

.name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}
</style>
