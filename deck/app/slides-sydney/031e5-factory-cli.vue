<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Managing the factory through an agent + pulld CLI: open dark canvas, single violet rail,
 * terse real transcript, and hairline command index (zero boxed cards or filler prose).
 */
const groups = [
  { label: 'Inspect', commands: ['ps', 'digest'] },
  { label: 'Run', commands: ['watch <id>', 'submit', 'start'] },
  { label: 'Control', commands: ['cancel <id>', '@pulld status', '@pulld repair'] },
] as const

defineSlide({
  title: 'Agents manage the factory',
  chapter: 'How',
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
        <span>check unhead#1104 and what needs me</span>
      </p>

      <div class="turn">
        <code class="cmd">pulld ps</code>
        <span class="out">job-cb07fc96 · review · unjs/unhead#1104 · running</span>
      </div>

      <div class="turn">
        <code class="cmd">pulld watch job-cb07fc96</code>
        <span class="out">Read: src/action.ts</span>
        <span class="out ok">🟢 Ready · V80 · Check Run [logs]</span>
      </div>

      <div class="turn">
        <code class="cmd">pulld digest</code>
        <span class="out">Pinned "Needs you" Issue · 0 LLM tokens</span>
      </div>
    </div>

    <div class="ref deck-rise" :style="{ '--i': 1 }">
      <dl class="groups">
        <div v-for="group in groups" :key="group.label" class="group">
          <dt class="deck-eyebrow">
            {{ group.label }}
          </dt>
          <dd class="cmds">
            <code v-for="cmd in group.commands" :key="cmd">{{ cmd }}</code>
          </dd>
        </div>
      </dl>

      <p class="fleet-note">
        <span class="deck-eyebrow">Layer 2 fleet</span>
        <code>harlan-github-agent control</code>
      </p>
    </div>
  </div>
</template>

<style scoped>
.cli {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  align-items: center;
  gap: var(--deck-s-8);
  width: 100%;
}

.transcript {
  display: grid;
  gap: var(--deck-s-5);
  padding-left: var(--deck-s-6);
  border-left: 2px solid var(--deck-factory);
  font-family: var(--font-mono);
}

.prompt {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
  padding-bottom: var(--deck-s-4);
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
  gap: var(--deck-s-1);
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
  gap: var(--deck-s-5);
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.groups {
  display: grid;
  gap: var(--deck-s-5);
  margin: 0;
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

.fleet-note {
  display: grid;
  gap: var(--deck-s-1);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.fleet-note code {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}
</style>
