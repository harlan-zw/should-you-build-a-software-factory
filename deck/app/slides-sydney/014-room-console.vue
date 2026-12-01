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
  chapter: 'Out of credits',
  notes: `2:00 → 2:40

Straight after "surely I can build this myself", before the room sees my factory. Point to the QR. Say the address. Leave time to scan. The count under the QR fills in live.

Say
Before I show you my split, where would you put yours? Scan this, tap your role, and split a thousand dollars across five jobs: checking every PR before merge, fixing what that check finds, fixing bugs in production, working the issue queue, or keeping the money. No sign-in, no free text. I'll show you the room next to mine.

At the count
Read the number of phones. Don't mention the split yet. That's the payoff later.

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
  </div>
</template>

<style scoped>
.room {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-7);
}
</style>
