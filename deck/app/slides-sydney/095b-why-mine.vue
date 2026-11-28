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
  { icon: 'i-lucide-folder-git-2', text: 'Agents only edit a checkout' },
  { icon: 'i-lucide-shield-check', text: 'The controller makes every GitHub write' },
  { icon: 'i-lucide-message-square-text', text: 'One comment format, private details removed' },
  { icon: 'i-lucide-chart-no-axes-column', text: 'Every turn recorded and priced' },
]

defineSlide({
  title: 'Why I built my own anyway',
  chapter: 'Should you build one?',
  notes: `15:15 → 15:55

DRAFT: rewrite these reasons in your own words.

Point to the model list, then the four controls.

Say
So why build my own? Two reasons. I want to choose the model for each job, and switch when a better one ships. Review runs on a different model from the work. And I want control over everything the factory writes in public, because some of it posts under my account. So here is how I would decide.

If asked
Each provider sets a model per role. The controller supports Codex and OpenCode, and OpenCode reaches GLM through the Z.ai coding plan. I also wanted this to fit GitHub, run on hardware I own, and use subscriptions I already pay for.

Sources
Harlan GitHub Agent status, read 24 November 2026. Harlan Agent Kit #754 and #756.`,
})
</script>

<template>
  <DeckHeading size="md">
    Why I built my own anyway
  </DeckHeading>
  <div class="reasons">
    <section class="reason deck-panel deck-rise">
      <h2>Any model, per job</h2>
      <dl class="roles">
        <div v-for="item in roles" :key="item.role">
          <dt>{{ item.role }}</dt>
          <dd class="deck-pill" :data-review="item.role === 'Review' || undefined">
            {{ item.model }}
          </dd>
        </div>
      </dl>
      <p class="deck-label mt-auto">
        Through Codex or OpenCode, including GLM. Switch providers without rewriting the factory.
      </p>
    </section>
    <section class="reason deck-panel deck-rise" :style="{ '--i': 1 }">
      <h2>Control over what ships</h2>
      <ul class="grid gap-6">
        <li v-for="item in controls" :key="item.text" class="control">
          <span class="control-icon"><UIcon :name="item.icon" aria-hidden="true" /></span>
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
  gap: 40px;
}

.reason {
  display: flex;
  flex-direction: column;
  gap: 32px;
  min-height: 600px;
  padding: 48px;
}

.reason h2 {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 52px;
  font-weight: 650;
  line-height: 1.1;
}

.roles {
  display: grid;
  gap: 14px;
}

.roles div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ui-border);
  font-size: 32px;
}

.roles dt {
  color: var(--ui-text-highlighted);
}

.roles dd {
  font-size: 24px;
}

.roles dd[data-review] {
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border));
  color: var(--deck-factory);
}

.control {
  display: flex;
  align-items: center;
  gap: 22px;
  color: var(--ui-text-highlighted);
  font-size: 34px;
  line-height: 1.25;
}

.control-icon {
  display: grid;
  flex: 0 0 68px;
  place-items: center;
  height: 68px;
  border-radius: 18px;
  background: color-mix(in oklab, var(--deck-factory) 15%, transparent);
  color: var(--deck-factory);
  font-size: 36px;
}
</style>
