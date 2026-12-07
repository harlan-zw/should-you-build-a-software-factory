<script setup lang="ts">
import type { DeckRailStation } from '~/components/DeckRail.vue'
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

/**
 * Re-uses the signature DeckRail graphic (from 948-factory-definition.vue):
 * - Click 0: Uncapped Review ↔ Repair ring traps the agent spinning faster and faster in real time.
 * - Click 1: Capped at 3 loops — breaks cleanly out of the ring and hands over to the amber Human gate.
 */
const click = useDeckClickCount()
const capped = computed(() => click.value >= 1)

const stations = computed<DeckRailStation[]>(() => [
  { title: 'Code', detail: 'Open PR', owner: 'factory' },
  {
    title: 'Review ↔ Repair',
    detail: capped.value ? 'Max 3 loops' : 'Uncapped loop',
    owner: 'factory',
    loop: true,
  },
  {
    title: 'Human',
    detail: capped.value ? 'harlan-agent-blocked' : 'Never reached',
    owner: 'human',
  },
])

defineSlide({
  title: 'Cap review loops',
  chapter: 'Lessons',
  loop: 'factory',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    Cap review loops
  </DeckHeading>

  <DeckRail
    :stations="stations"
    :laps="capped ? 3 : 'infinite'"
    show-counter
    :label="capped
      ? 'With a 3-loop cap, an agent runs at most 3 Review and Repair laps before breaking out to the amber Human gate with harlan-agent-blocked.'
      : 'Without a cap, an agent enters the Review and Repair ring and spins endlessly faster and faster without ever reaching the Human gate.'"
  />
</template>
