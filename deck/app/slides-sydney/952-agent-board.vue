<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'The board',
  chapter: 'Spare',
  loop: 'factory',
  notes: `Spare. Cut from the main run on 1 December 2026: the timeline slide replaced it. Kept for its visual.

Let the board sit. Point at the three columns, then the red incident line.

Say
And this is the board I built to watch it. What's up next, what's running, what's done. That red line at the top: fifteen incidents, right now. It is never all green.

If asked
It runs on Hogwild behind a Passkey. Every task, review and routine run lands here, and I can pause the whole factory from the top right.

Sources
deck/public/sources/sydney/agent-board.png, captured from agent.harlanzw.com on 1 December 2026.`,
})
</script>

<template>
  <DeckHeading size="md">
    The board
  </DeckHeading>
  <DeckShot
    src="/sources/sydney/agent-board.png"
    alt="The Harlan GitHub Agent board: an incident banner with 15 incidents, a Take Ownership list with Action required items, then three columns: Up next 15, Running 0, Done 142."
    :width="1600"
    :height="1000"
    url="agent.harlanzw.com"
    class="board deck-rise"
  />
</template>

<style scoped>
.board {
  width: 1180px;
  margin-inline: auto;
}
</style>
