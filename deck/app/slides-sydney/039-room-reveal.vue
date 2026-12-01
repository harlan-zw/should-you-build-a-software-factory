<script setup lang="ts">
import type { RoomMark } from '~/components/RoomTrianglePlot.vue'
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

// My own judgement, not measured: weights for Ship time, Code quality, Money.
const me: RoomMark[] = [
  { label: 'Me, Review on', point: [0.2, 0.7, 0.1], side: 'right' },
  { label: 'Me, Review off', point: [0.5, 0.15, 0.35], side: 'left' },
]

/** "Review on" first. The click brings in "Review off" and the arrow between them. */
const click = useDeckClickCount()
const shown = computed(() => me.slice(0, click.value >= 1 ? 2 : 1))

defineSlide({
  title: 'You vs me',
  chapter: 'So what',
  clicks: 1,
  notes: `7:30 → 8:10

Let the dots land. Read where the room sits first, then the split by who runs a factory, then my "Review on" mark. Click once for "Review off".

Say
Here's where you sit. [Read it: most of you lean toward ship time, or quality, or money.] Filled dots run a factory; outlined dots don't yet. [Say whether they sit apart.] And here's me with Review on: code quality, whatever it cost.

[click]
Then I moved down here, toward ship time and keeping the bill down. I turned Review off. That move is most of what I learned.

If asked
Each phone answered three either-or questions, one for each pair of corners. Each answer adds a point to one corner, so there are only seven places a phone can land. Phones on the same place stack up.

If the console is down
Show my marks only. Say: "I started up here." Click. "And I moved down here."

Sources
Room responses from this session only. My two marks are my estimate.`,
})
</script>

<template>
  <DeckHeading size="md">
    You vs me
  </DeckHeading>
  <div class="reveal">
    <RoomTriangle :me="shown" by-factory aside open="closed" :size="640" :cell="14" class="deck-rise" />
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
