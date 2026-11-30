<script setup lang="ts">
import { defineSlide } from '#imports'

const steps = [
  { title: 'Tap your role', detail: 'And whether you run a factory' },
  { title: 'Split US$1,000', detail: 'Review, Repair, live fixes, issue work, or keep it' },
  { title: 'Keep the page open', detail: 'I ask one more question later' },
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
    <RoomQr open="budget" class="deck-rise" />
    <ol class="grid gap-10">
      <li v-for="(step, index) in steps" :key="step.title" class="step deck-rise" :style="{ '--i': index + 1 }">
        <b aria-hidden="true">{{ index + 1 }}</b>
        <span>
          <strong>{{ step.title }}</strong>
          <span class="deck-label block">{{ step.detail }}</span>
        </span>
      </li>
    </ol>
    <RoomBudgetBars class="deck-rise w-[620px]" :style="{ '--i': 4 }" />
  </div>
</template>

<style scoped>
.room {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 72px;
}

.step {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}

.step b {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: color-mix(in oklab, var(--deck-human) 16%, transparent);
  box-shadow: inset 0 0 0 2px var(--deck-human);
  color: var(--deck-human);
  font-family: var(--font-mono);
  font-size: 30px;
}

.step strong {
  display: block;
  color: var(--ui-text-highlighted);
  font-size: 44px;
  font-weight: 650;
  line-height: 1.15;
}

.step .deck-label {
  font-size: 28px;
}
</style>
