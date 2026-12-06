<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Post-merge verification with explicit ownership in DESIGN.md grammar:
 * - Implementing agent owns Deploy + Smoke (owns the ship until prod is verified).
 * - Automations own ongoing Health (nuxt-checkin) + Feedback (Sentry & user reports).
 * - Failure opens a Repair PR (factory) or rolls back (human).
 */
const groups = [
  {
    owner: 'Implementing agent',
    checks: [
      { name: 'Deploy', probe: 'deploy live', time: '18s' },
      { name: 'Smoke', probe: '200 OK + content', time: '9s' },
    ],
  },
  {
    owner: 'Automations',
    checks: [
      { name: 'Health', probe: 'nuxt-checkin · D1 · queues', time: 'daily' },
      { name: 'Feedback', probe: 'Sentry + user reports', time: 'live' },
    ],
  },
] as const

defineSlide({
  title: 'Ship, then verify',
  chapter: 'Spare',
  loop: 'factory',
})
</script>

<template>
  <WorkflowStep step="Ship" />
  <DeckHeading size="md">
    Ship, then verify
  </DeckHeading>

  <div class="verify">
    <div class="groups" aria-label="Post-merge verification by owner: Implementing agent owns Deploy (18s) and Smoke (9s); Automations own Health via nuxt-checkin (daily) and Feedback via Sentry and user reports (live)">
      <section v-for="(group, gIndex) in groups" :key="group.owner" class="group">
        <div class="group-head">
          <DeckChip owner="factory" mono size="meta">
            {{ group.owner }}
          </DeckChip>
        </div>
        <ol class="rows">
          <li
            v-for="(check, index) in group.checks"
            :key="check.name"
            class="row deck-rise"
            :style="{ '--i': (gIndex * 2 + index) * 0.14 }"
          >
            <span class="sq" aria-hidden="true" />
            <strong class="name">{{ check.name }}</strong>
            <code class="probe">{{ check.probe }}</code>
            <span class="time">{{ check.time }}</span>
          </li>
        </ol>
      </section>
    </div>

    <div class="fail-strip deck-fade" :style="{ '--i': 0.7 }" aria-label="On failure: factory opens Repair PR or human rolls back">
      <span class="deck-eyebrow">On failure</span>
      <span class="hair" aria-hidden="true" />
      <DeckChip owner="factory" mono size="meta">
        fail → Repair PR
      </DeckChip>
      <DeckChip owner="human" mono size="meta">
        You → rollback
      </DeckChip>
    </div>
  </div>
</template>

<style scoped>
.verify {
  display: grid;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-5);
}

.groups {
  display: grid;
  gap: var(--deck-s-6);
}

.group {
  display: grid;
  gap: var(--deck-s-3);
}

.group-head {
  display: flex;
  align-items: center;
}

.rows {
  display: grid;
  border-top: 1px solid var(--ui-border-accented);
}

.row {
  display: grid;
  grid-template-columns: 20px 260px minmax(0, 1fr) 120px;
  align-items: center;
  gap: var(--deck-s-6);
  padding: var(--deck-s-4) 0;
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
  font-size: var(--deck-fs-lead);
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
