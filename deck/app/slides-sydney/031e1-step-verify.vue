<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Three-stage verification in native DESIGN.md style: Pre-PR (pulld bwrap),
 * Post-merge (verify-release.yml / harlan-github-agent), and Scheduled (Automations).
 */
const stages = [
  {
    phase: 'Pre-PR · pulld',
    checks: [
      { name: 'bwrap verify', probe: 'tests & types before patch push', time: 'pre-PR' },
    ],
  },
  {
    phase: 'Post-merge · verify-release.yml',
    checks: [
      { name: 'Deploy', probe: 'deploy live', time: '18s' },
      { name: 'Smoke', probe: '200 OK + SHA · harlan-github-agent', time: '9s' },
    ],
  },
  {
    phase: 'Scheduled · Automations',
    checks: [
      { name: 'Health', probe: 'nuxt-checkin · D1 · queues', time: 'daily' },
      { name: 'Feedback', probe: 'Sentry + user reports', time: 'live' },
    ],
  },
] as const

defineSlide({
  title: 'Ship, then verify',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <WorkflowStep step="Ship" />
  <DeckHeading size="md">
    Ship, then verify
  </DeckHeading>

  <div class="verify">
    <div class="stages" aria-label="Three-stage verification: Pre-PR via pulld bwrap verify, Post-merge Deploy and Smoke with 200 OK and SHA, and Scheduled Automations for Health and Sentry Feedback">
      <section v-for="(stage, stageIndex) in stages" :key="stage.phase" class="stage">
        <p class="stage-label deck-eyebrow">
          {{ stage.phase }}
        </p>
        <ol class="rows">
          <li
            v-for="(check, index) in stage.checks"
            :key="check.name"
            class="row deck-rise"
            :style="{ '--i': (stageIndex * 2 + index) * 0.12 }"
          >
            <span class="sq" aria-hidden="true" />
            <strong class="name">{{ check.name }}</strong>
            <code class="probe">{{ check.probe }}</code>
            <span class="time">{{ check.time }}</span>
          </li>
        </ol>
      </section>
    </div>

    <div class="fail-strip deck-fade" :style="{ '--i': 0.8 }" aria-label="On failure: factory opens Repair PR or human rolls back">
      <span class="deck-eyebrow">On failure</span>
      <span class="hair" aria-hidden="true" />
      <DeckChip owner="factory" mono size="meta">
        fail → Repair PR
      </DeckChip>
      <DeckChip owner="human" mono size="meta">
        rollback
      </DeckChip>
    </div>
  </div>
</template>

<style scoped>
.verify {
  display: grid;
  gap: var(--deck-s-5);
  width: 100%;
}

.stages {
  display: grid;
  gap: var(--deck-s-4);
}

.stage {
  display: grid;
  gap: var(--deck-s-2);
}

.stage-label {
  color: var(--ui-text-dimmed);
}

.rows {
  display: grid;
  border-top: 1px solid var(--ui-border);
}

.row {
  display: grid;
  grid-template-columns: 20px 300px minmax(0, 1fr) 120px;
  align-items: center;
  gap: var(--deck-s-6);
  padding: var(--deck-s-3) 0;
  border-bottom: 1px solid var(--ui-border);
}

.sq {
  display: block;
  width: 20px;
  height: 20px;
  background: var(--deck-pass);
}

.name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.probe {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
}

.time {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.fail-strip {
  display: flex;
  align-items: center;
  gap: var(--deck-s-5);
}

.hair {
  flex: 1;
  height: 1px;
  background: var(--ui-border);
}
</style>
