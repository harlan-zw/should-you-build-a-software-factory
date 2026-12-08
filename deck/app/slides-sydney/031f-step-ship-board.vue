<script setup lang="ts">
import { defineSlide } from '#imports'

const boardUrl = 'https://agent.harlanzw.com/'

defineSlide({
  title: 'The board',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    The board
  </DeckHeading>
  <figure class="board deck-panel deck-rise">
    <div class="chrome">
      <a :href="boardUrl" target="_blank" rel="noopener noreferrer" class="url">
        agent.harlanzw.com
      </a>
    </div>
    <div class="viewport">
      <img
        src="/sources/sydney/agent-board-2026-12-02.png"
        alt="The Harlan Agent board: filters for Review, Repair, Conflict resolution, Baseline, Triage and Issue work, plus Up next, Running and Done pull requests."
        width="1696"
        height="800"
        class="shot"
      >
    </div>
  </figure>
</template>

<style scoped>
.board {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  width: 100%;
  height: 740px;
  margin-top: var(--deck-s-4);
  overflow: hidden;
  border-color: var(--ui-border-accented);
}

.chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
  padding: 10px 18px;
  border-bottom: 1px solid var(--ui-border);
  background: color-mix(in oklab, var(--ui-bg) 88%, black);
  font-family: var(--font-mono);
  font-size: 16px;
}

.url {
  color: var(--ui-text-toned);
  text-decoration: none;
}

.url:hover {
  color: var(--ui-text-highlighted);
}

.viewport {
  position: relative;
  min-height: 0;
  overflow: hidden;
  background: var(--ui-bg);
}

.shot {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
}
</style>
