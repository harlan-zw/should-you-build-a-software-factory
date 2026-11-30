<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { defineSlide } from '#imports'

// The audience acts at every step, so each mark is the room's outlined cell.
const steps: DeckStep[] = [
  { title: 'Tap your role', detail: 'And whether you run a factory', owner: 'room' },
  { title: 'Split US$1,000', detail: 'Review, Repair, live fixes, issue work, or keep it', owner: 'room' },
  { title: 'Keep the page open', detail: 'I ask one more question later', owner: 'room' },
]

defineSlide({
  title: 'Where would you spend it?',
  chapter: 'The question',
  notes: `1:00 → 1:40

Point to the QR. Say the address. Leave time to scan. The bars fill in live.

Say
Before I show you where my money went, where would you put yours? Scan this, tap your role, and split a thousand dollars across the jobs a factory can do. No sign-in, no free text. I'll show you how the room split it next to mine.

At the bars
Read the response count. Don't comment on the split yet. That's the payoff later.

If asked
Votes stay in memory on this laptop's server. Nothing is public. One answer per phone; a second answer replaces the first.

If the console is down
Say: "I'll just show you mine." Skip the room overlay on the reveal slide.`,
})
</script>

<template>
  <DeckHeading size="md">
    Where would you spend it?
  </DeckHeading>
  <div class="room">
    <RoomQr open="budget" :size="300" class="deck-rise" />
    <DeckSteps :steps />
    <RoomBudgetBars class="deck-rise w-[620px]" :dots="false" :style="{ '--i': 4 }" />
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
