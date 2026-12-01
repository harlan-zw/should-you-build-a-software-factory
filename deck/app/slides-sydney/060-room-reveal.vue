<script setup lang="ts">
import type { RoomMark } from '~/components/RoomTrianglePlot.vue'
import { defineSlide } from '#imports'

// My own judgement, not measured: weights for Ship time, Code quality, Money.
const me: RoomMark[] = [
  { label: 'Me, Review on', point: [0.2, 0.7, 0.1], side: 'right' },
  { label: 'Me, Review off', point: [0.5, 0.15, 0.35], side: 'left' },
]

defineSlide({
  title: 'You vs me',
  chapter: 'What it cost',
  notes: `11:30 → 12:25

Let the dots land. Read where the room sits first, then the split by who runs a factory, then my two marks.

Say
Here's where you sit. [Read it: most of you lean toward ship time, or quality, or money.] Filled dots run a factory; outlined dots don't yet. [Say whether they sit apart.] And here's me. With Review on, I sat up here: code quality, whatever it cost. Then I moved down here, toward ship time and keeping the bill down. Because I ran out of credits, and I turned Review off.

My marks are my own judgement, not measured. The room's dots are real answers from this session.

If asked
Each phone answered three either-or questions, one for each pair of corners. Each answer adds a point to one corner, so there are only seven places a phone can land. Phones on the same place stack up.

If the console is down
Show my two marks only. Say: "I started up here, and I moved down here."

Sources
Room responses from this session only. My two marks are my estimate.`,
})
</script>

<template>
  <DeckHeading size="md">
    You vs me
  </DeckHeading>
  <div class="reveal">
    <RoomTriangle :me by-factory aside open="closed" :size="640" :cell="14" class="deck-rise" />
    <p class="deck-source deck-rise" :style="{ '--i': 2 }">
      Room: answers from this session, one dot per phone · Me: my own judgement, not measured
    </p>
  </div>
</template>

<style scoped>
.reveal {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-4);
}
</style>
