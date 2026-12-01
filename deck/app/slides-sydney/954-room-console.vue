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
  notes: `Spare. Moved out of the main run on 1 December 2026 until we decide where the room console slots in. Later slides still show the room QR and the reveal.

Right after "ship quicker and more confidently". Point to the QR. Say the address. Leave time to scan. The triangle fills with one dot per phone as answers land.

Say
Quicker and more confident costs something. Where would you pay? Scan this, tap your role, then answer three quick either-or questions. Each one makes you pick between two of these: ship time, code quality, or money. No sign-in, no free text. I'll show you where the room sits later, next to where I sit.

At the count
Read the number of phones. Don't read the triangle yet. That's the payoff later.

If asked
Answers stay in memory on this laptop's server. Nothing is public. One answer per phone; a second answer replaces the first.

If the console is down
Say: "I'll just show you where I sit." Skip the room dots on the reveal slide.`,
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
