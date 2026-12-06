<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Managing the factory through an agent + CLI: open dark canvas, single violet rail,
 * terse real transcript, and hairline command index (zero boxed cards or filler prose).
 */
const groups = [
  { label: 'Inspect', commands: ['ps', 'digest'] },
  { label: 'Run', commands: ['watch', 'submit', 'start'] },
  { label: 'Control', commands: ['cancel', 'pause', 'restart'] },
] as const

defineSlide({
  title: 'Agents manage the factory',
  chapter: 'Spare',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Agents manage the factory
  </DeckHeading>

  <div class="cli">
    <div class="transcript deck-rise">
      <p class="prompt">
        <span class="chev" aria-hidden="true">❯</span>
        <span>why is unhead#1104 stuck?</span>
      </p>

      <div class="turn">
        <code class="cmd">factory ps</code>
        <span class="out">rate limit · retrying</span>
      </div>

      <div class="turn">
        <code class="cmd">factory watch 1104</code>
        <span class="out ok">Ready · W4 C96 E5</span>
      </div>

      <div class="turn">
        <code class="cmd">factory digest</code>
        <span class="out">Pinned "Needs you" · 0 LLM tokens</span>
      </div>
    </div>

    <dl class="ref deck-rise" :style="{ '--i': 1 }">
      <div v-for="group in groups" :key="group.label" class="group">
        <dt class="deck-eyebrow">
          {{ group.label }}
        </dt>
        <dd class="cmds">
          <code v-for="cmd in group.commands" :key="cmd">{{ cmd }}</code>
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.cli {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  align-items: center;
  gap: var(--deck-s-8);
  width: 100%;
}

.transcript {
  display: grid;
  gap: var(--deck-s-6);
  padding-left: var(--deck-s-6);
  border-left: 2px solid var(--deck-factory);
  font-family: var(--font-mono);
}

.prompt {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
  padding-bottom: var(--deck-s-5);
  border-bottom: 1px solid var(--ui-border);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  line-height: 1.25;
}

.chev {
  flex: none;
  color: var(--deck-human);
  font-weight: 700;
}

.turn {
  display: grid;
  gap: var(--deck-s-2);
}

.cmd {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-small);
}

.out {
  padding-left: var(--deck-s-5);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-meta);
}

.out.ok {
  color: var(--deck-pass);
}

.ref {
  display: grid;
  gap: var(--deck-s-6);
  margin: 0;
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.group {
  display: grid;
  gap: var(--deck-s-2);
}

.cmds {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-2) var(--deck-s-4);
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
}
</style>
