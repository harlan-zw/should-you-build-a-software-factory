<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Issue triage, as three plain cases (issue-classification.ts in harlan-agent-kit).
 * Easy call: Jev is at least 90% sure and needs no code read, so its label stands.
 * Hard call: otherwise the Agent reads the code before the label goes on.
 * Someone else's issue waits for my approval before work starts.
 */
interface Step { label: string, image?: string, owner?: 'factory' | 'human' }
const jev: Step = { label: 'Jev takes a look', image: '/sources/sydney/typesafe.png' }
const label: Step = { label: 'Gets a label' }
const lanes: { name: string, owner?: 'human', steps: Step[] }[] = [
  { name: 'Easy call', steps: [jev, label] },
  { name: 'Hard call', steps: [jev, { label: 'Agent reads the code', image: '/sources/sydney/harlan-github-agent.png', owner: 'factory' }, label] },
  { name: 'Untrusted issue', owner: 'human', steps: [{ label: 'Waits for me', owner: 'human' }] },
]

/**
 * The triage labels that actually get used, most used first, with their GitHub colours
 * (agent-label.ts in harlan-agent-kit). Issues carrying each, 2 December 2026: ready-to-implement 598,
 * wait-to-implement 72, ready-to-spec 40. needs-info (14) and discussion (0) are left off.
 */
const labels = [
  { name: 'harlan-agent-ready-to-implement', color: '#0e8a16' },
  { name: 'harlan-agent-wait-to-implement', color: '#6e7781' },
  { name: 'harlan-agent-ready-to-spec', color: '#8250df' },
]

defineSlide({
  title: 'Is this issue ready?',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <WorkflowStep step="Triage" />
  <DeckHeading size="md">
    Is this issue ready?
  </DeckHeading>
  <div class="triage grid gap-[var(--deck-s-7)]">
    <div class="result">
      <DeckShot
        src="/sources/sydney/issue-triage-comment.png"
        alt="Harlan Agent Kit triage comment on skilld.dev issue 764: Ready to implement, difficulty 2 out of 5, impact 3 out of 5. Search hydration repeats the resolved-Skill count for every candidate from the same Repository. A folded plan for the implementing agent follows."
        :width="1464"
        :height="476"
        url="github.com/skilld-dev/skilld.dev/issues/764"
        class="shot deck-rise"
      />
      <ul class="labels deck-rise" :style="{ '--i': 1 }" aria-label="Possible triage labels">
        <li v-for="item in labels" :key="item.name">
          <GitHubLabel :name="item.name" :color="item.color" />
        </li>
      </ul>
    </div>
    <ol class="lanes" aria-label="Easy call: Jev takes a look, then the issue gets a label. Hard call: Jev takes a look, the Agent reads the code, then it gets a label. An untrusted issue waits for me.">
      <li v-for="(lane, row) in lanes" :key="lane.name" class="lane deck-rise" :data-owner="lane.owner" :style="{ '--i': row + 1 }">
        <span class="lane-name">{{ lane.name }}</span>
        <template v-for="(step, index) in lane.steps" :key="step.label">
          <span v-if="index" class="flex" aria-hidden="true">
            <DeckFlowLink />
          </span>
          <span class="step deck-panel" :data-owner="step.owner">
            <img v-if="step.image" :src="step.image" alt="" width="36" height="36" class="step-mark">
            {{ step.label }}
          </span>
        </template>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.lanes {
  display: grid;
  gap: var(--deck-s-4);
  justify-content: center;
}

/* One case per row: its name, then the steps it takes, left to right. */
.lane {
  display: grid;
  grid-template-columns: 330px auto;
  grid-auto-flow: column;
  grid-auto-columns: auto;
  align-items: center;
  justify-content: start;
  gap: var(--deck-s-3);
}

.lane-name {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 620;
  white-space: nowrap;
}

.lane[data-owner='human'] .lane-name {
  color: var(--tone);
}

.step {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  padding: var(--deck-s-3) var(--deck-s-5);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: var(--wght-title);
  white-space: nowrap;
}

.step[data-owner] {
  border-color: var(--tone);
}

.step[data-owner='human'] {
  color: var(--tone);
}

.step-mark {
  border-radius: 50%;
}

.result {
  display: grid;
  grid-template-columns: auto auto;
  justify-content: center;
  align-items: center;
  gap: var(--deck-s-7);
}

.labels {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-3);
}

.shot {
  width: 860px;
  justify-self: center;
}
</style>
