<script setup lang="ts">
import { defineSlide } from '#imports'

/** Live role-to-model configuration, read from the agent on 24 November 2026. */
const roles = [
  { role: 'Review', model: 'GPT-6.2 Sol' },
  { role: 'Issue work', model: 'GPT-6.1 Sol' },
  { role: 'Repair', model: 'GPT-6.1 Sol' },
  { role: 'Conflicts', model: 'GPT-6.1 Sol' },
  { role: 'Routines', model: 'GPT-6.1 Sol' },
]

const controls = [
  { text: 'Agents only edit a checkout' },
  { text: 'The controller makes every GitHub write' },
  { text: 'One comment format, private details removed' },
  { text: 'Every turn recorded and priced' },
]

defineSlide({
  title: 'What only my workflow needed',
  chapter: 'Learnings',
  notes: `15:25 → 15:55

Still learning seven. Point to the model list, then the four controls.

Say
Because my workflow isn't the average one. This is the part that's shaped like me. I choose the model for each job, and Review runs on a different model from the work. And I control everything the factory writes in public, because some of it posts under my account. Your factory would need different parts. Build only those.

Mine needs some changes too.

If asked
Each provider sets a model per role. The controller supports Codex and OpenCode, and OpenCode reaches GLM through the Z.ai coding plan. I also wanted this to fit GitHub, run on hardware I own, and use subscriptions I already pay for.

Sources
Harlan GitHub Agent status, read 24 November 2026. Harlan Agent Kit #754 and #756.`,
})
</script>

<template>
  <DeckHeading size="md">
    What only my workflow needed
  </DeckHeading>
  <div class="reasons">
    <section class="reason deck-panel deck-rise">
      <h2 class="deck-card-title">
        Any model, per job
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
    <section class="reason deck-panel deck-rise" :style="{ '--i': 1 }">
      <h2 class="deck-card-title">
        Control over what ships
      </h2>
      <ul class="controls">
        <li v-for="item in controls" :key="item.text" class="control">
          <DeckOwnerMark owner="factory" :size="28" />
          {{ item.text }}
        </li>
      </ul>
      <p class="deck-label mt-auto">
        Some of what it writes posts under my account.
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
