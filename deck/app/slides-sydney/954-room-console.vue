<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { defineSlide } from '#imports'

// The audience acts at every step, so each mark is the room's outlined cell.
const steps: DeckStep[] = [
  { title: 'Tap your role', detail: 'And whether you run a factory', owner: 'room' },
  { title: 'Answer three quick trade-offs', detail: 'Speed, code quality or money', owner: 'room' },
  { title: 'Keep the page open', detail: 'I ask one more question later', owner: 'room' },
]

defineSlide({
  title: 'Where do you sit?',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    Where do you sit?
  </DeckHeading>
  <div class="room">
    <RoomQr :size="260" :dots="false" class="deck-rise" />
    <DeckSteps :steps />
    <RoomTriangle open="survey" :size="420" :cell="12" :label="28" class="deck-rise" :style="{ '--i': 2 }" />
  </div>
</template>

<style scoped>
.room {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-7);
}
</style>
