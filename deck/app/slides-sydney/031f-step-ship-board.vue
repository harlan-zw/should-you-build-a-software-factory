<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'The board',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <WorkflowStep step="Ship" />
  <DeckHeading size="md">
    The board
  </DeckHeading>
  <DeckShot
    src="/sources/sydney/agent-board-2026-12-02.png"
    alt="The refreshed Harlan GitHub Agent board, captured 2 December 2026: an incident banner, filters for Review, Repair, Conflict resolution, Baseline, Triage and Issue work, Needs you 21 and Agent tasks 17, then three columns: Up next 12, Running 0, Done 140 with READY, BLOCKED and PENDING pull requests."
    :width="1696"
    :height="800"
    url="agent.harlanzw.com"
    class="board deck-rise"
  />
</template>

<style scoped>
/* As wide as the slide allows while the bottom clears the footer. */
.board {
  width: 1560px;
  margin-inline: auto;
}
</style>
