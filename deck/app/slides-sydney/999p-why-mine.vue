<script setup lang="ts">
import { defineSlide } from '#imports'

/** Live role-to-model configuration (24 November 2026) and supported providers (EVIDENCE.md E16). */
const roles = [
  { role: 'Review (highest stakes)', model: 'GPT-6.2 Sol' },
  { role: 'Issue, Repair, Conflicts, Routines', model: 'GPT-6.1 Sol' },
  { role: 'Provider backends', model: 'Codex · OpenCode (GLM)' },
]

const controls = [
  { text: 'Agents only edit their own copy' },
  { text: 'The factory makes every GitHub write' },
  { text: 'One comment format, private details removed' },
  { text: 'Every run recorded and priced' },
]

defineSlide({
  title: 'What only my workflow needed',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    What only my workflow needed
  </DeckHeading>
  <div class="reasons">
    <section class="reason deck-panel deck-rise">
      <h2 class="deck-card-title">
        Doesn't speak for me
      </h2>
      <ul class="controls">
        <li v-for="item in controls" :key="item.text" class="control">
          <DeckOwnerMark owner="factory" :size="28" />
          {{ item.text }}
        </li>
      </ul>
      <p class="deck-label mt-auto">
        My name sits on every public issue, comment, and PR.
      </p>
    </section>
    <section class="reason deck-panel deck-rise" :style="{ '--i': 1 }">
      <h2 class="deck-card-title">
        My models, my budget
      </h2>
      <dl class="roles">
        <div v-for="item in roles" :key="item.role">
          <dt>{{ item.role }}</dt>
          <dd>
            <DeckChip class="model" owner="neutral" mono>
              {{ item.model }}
            </DeckChip>
          </dd>
        </div>
      </dl>
      <p class="deck-label mt-auto">
        Through Codex or OpenCode, including GLM. Switch providers without rewriting the factory.
      </p>
    </section>
  </div>
</template>

<style scoped>
.reasons {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--deck-s-6);
}

.reason {
  display: flex;
  flex-direction: column;
  gap: var(--deck-s-5);
  min-height: 600px;
  padding: var(--deck-s-7);
}

.reason .deck-card-title {
  font-size: var(--deck-fs-card);
}

.roles {
  display: grid;
  gap: var(--deck-s-2);
}

.roles div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
  padding-bottom: var(--deck-s-2);
  border-bottom: 1px solid var(--ui-border);
  font-size: var(--deck-fs-body);
}

.roles dt {
  color: var(--ui-text-highlighted);
}

.roles .model {
  font-size: var(--deck-fs-meta);
}

.controls {
  display: grid;
  gap: var(--deck-s-4);
}

.control {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  line-height: 1.25;
}
</style>
