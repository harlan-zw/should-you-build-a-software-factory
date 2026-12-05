<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Managing the software factory itself through an agent + CLI (`harlan-github-agent control`).
 * Stripped back to raw transcript + plain command index.
 */
const groups = [
  { label: 'Inspect', commands: ['status', 'tasks', 'incidents', 'reviews'] },
  { label: 'Coordinate', commands: ['watch-pr', 'handoffs', 'post-handoff'] },
  { label: 'Control', commands: ['routine-run', 'cancel', 'pause', 'restart'] },
] as const

defineSlide({
  title: 'Agents manage the factory',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <WorkflowStep step="Ship" />
  <DeckHeading size="md">
    Agents manage the factory
  </DeckHeading>

  <div class="cli-stage">
    <div class="session deck-panel deck-rise">
      <p class="prompt">
        <span class="chev" aria-hidden="true">❯</span>
        <span>why is unhead#1104 stuck? check the factory and watch it through review</span>
      </p>

      <div class="step">
        <p class="cmd">
          <span class="bullet" aria-hidden="true">●</span> harlan-github-agent control incidents
        </p>
        <p class="out">
          review#418 · unjs/unhead · rate limit · retrying
        </p>
      </div>

      <div class="step">
        <p class="cmd">
          <span class="bullet" aria-hidden="true">●</span> harlan-github-agent control watch-pr --repo unjs/unhead --number 1104
        </p>
        <p class="out ok">
          READY · 94/100 · 0 blocking findings
        </p>
      </div>

      <p class="reply">
        Transient rate limit cleared on retry — <b>unjs/unhead#1104</b> is ready to merge.
      </p>
    </div>

    <dl class="ref deck-rise" :style="{ '--i': 1 }">
      <div v-for="group in groups" :key="group.label" class="group">
        <dt class="group-label">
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
.cli-stage {
  display: grid;
  grid-template-columns: 1.45fr 0.85fr;
  align-items: center;
  gap: var(--deck-s-8);
  margin-top: var(--deck-s-5);
}

.session {
  display: grid;
  gap: var(--deck-s-5);
  padding: var(--deck-s-7);
  font-family: var(--font-mono);
}

.prompt {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
  padding-bottom: var(--deck-s-5);
  border-bottom: 1px solid var(--ui-border);
  color: var(--ui-text-highlighted);
  font-size: 26px;
  line-height: 1.35;
}

.chev {
  flex: none;
  color: var(--deck-human);
  font-weight: 700;
}

.step {
  display: grid;
  gap: 8px;
}

.cmd {
  color: var(--ui-text-highlighted);
  font-size: 21px;
  line-height: 1.4;
}

.bullet {
  color: var(--deck-factory);
  margin-right: 6px;
}

.out {
  padding-left: 28px;
  color: var(--ui-text-toned);
  font-size: 20px;
  line-height: 1.4;
}

.out.ok {
  color: var(--deck-pass);
}

.reply {
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
  color: var(--ui-text-toned);
  font-family: var(--font-sans);
  font-size: 26px;
  line-height: 1.4;
}

.reply b {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.ref {
  display: grid;
  gap: var(--deck-s-6);
  margin: 0;
  padding-left: var(--deck-s-6);
  border-left: 1px solid var(--ui-border);
}

.group {
  display: grid;
  gap: var(--deck-s-2);
}

.group-label {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
}

.cmds {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin: 0;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
  line-height: 1.5;
}
</style>
