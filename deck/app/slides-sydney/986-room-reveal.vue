<script setup lang="ts">
import type { RoomMark } from '~/components/RoomTrianglePlot.vue'
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

// My own judgement, not measured: weights for Speed, Code quality, Money.
const me: RoomMark[] = [
  { label: 'Me, Review on', point: [0.2, 0.7, 0.1], side: 'right' },
  { label: 'Me, Review off', point: [0.5, 0.15, 0.35], side: 'left' },
]

/** "Review on" first. The click brings in "Review off" and the arrow between them. */
const click = useDeckClickCount()
const shown = computed(() => me.slice(0, click.value >= 1 ? 2 : 1))

defineSlide({
  title: 'You vs me',
  chapter: 'Spare',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    You vs me
  </DeckHeading>
  <div class="reveal">
    <RoomTriangle :me="shown" by-factory aside open="closed" :size="640" :cell="14" class="deck-rise" />
  </div>
</template>

<style scoped>
.reveal {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-4);
}
</style>
