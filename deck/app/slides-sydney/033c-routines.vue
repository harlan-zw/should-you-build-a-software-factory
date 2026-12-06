<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Pure visual explanation of an automation: a deterministic binary check runs first
 * (0 tokens when healthy) and only wakes an agent to investigate when something is wrong.
 */
const checks = ['CI', 'Sentry', 'User feedback', 'Health checks', 'Deps']

defineSlide({
  title: 'Automations',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="factory" mono size="meta">
    deterministic check first
  </DeckChip>

  <DeckHeading size="md">
    Automations
  </DeckHeading>

  <div class="auto" role="img" aria-label="An automation runs a deterministic code check on CI, Sentry, user feedback, health checks, and dependencies. If healthy, it stops using 0 tokens. If something is wrong, an agent steps in to investigate.">
    <!-- Left: deterministic check -->
    <section class="check deck-rise">
      <span class="deck-eyebrow">1 · Code runs first</span>
      <strong class="check-title">Binary check</strong>
      <ul class="signals">
        <li v-for="item in checks" :key="item" class="signal">
          <span class="dot" aria-hidden="true" />
          <span>{{ item }}</span>
        </li>
      </ul>
    </section>

    <!-- Connector -->
    <svg class="wires deck-fade" viewBox="0 0 120 320" width="120" height="320" aria-hidden="true">
      <path d="M 0 160 H 54 V 72 H 112" class="wire pass-wire" />
      <polygon points="106,66 118,72 106,78" class="tip pass-tip" />
      <path d="M 54 160 V 248 H 112" class="wire fail-wire" />
      <polygon points="106,242 118,248 106,254" class="tip fail-tip" />
      <rect x="49" y="155" width="10" height="10" class="node-sq" />
    </svg>

    <!-- Right: binary outcome -->
    <div class="outcomes deck-rise" :style="{ '--i': 0.35 }">
      <section class="branch">
        <div class="b-head">
          <span class="sq pass" aria-hidden="true" />
          <strong class="b-title">Healthy</strong>
        </div>
        <p class="b-stat">
          <b class="deck-fig">0</b> tokens · done
        </p>
        <DeckCellBar :value="0" :max="12" :cells="12" owner="neutral" label="0 LLM tokens spent" />
      </section>

      <section class="branch divided">
        <div class="b-head">
          <span class="sq fail" aria-hidden="true" />
          <strong class="b-title">Something's wrong</strong>
        </div>
        <p class="b-stat hot">
          <b class="deck-fig">Agent investigates</b>
        </p>
        <DeckCellBar :value="12" :max="12" :cells="12" owner="factory" label="Agent steps in to investigate" />
      </section>
    </div>
  </div>
</template>

<style scoped>
.auto {
  display: grid;
  grid-template-columns: 440px 120px minmax(0, 1fr);
  align-items: center;
  width: 100%;
  margin-top: var(--deck-s-6);
  padding: var(--deck-s-6) 0;
  border-top: 1px solid var(--ui-border-accented);
  border-bottom: 1px solid var(--ui-border);
}

.check {
  display: grid;
  align-content: center;
  gap: var(--deck-s-4);
  padding-right: var(--deck-s-6);
}

.check-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.signals {
  display: grid;
  gap: var(--deck-s-3);
  margin-top: var(--deck-s-2);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.signal {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.dot {
  flex: none;
  width: 10px;
  height: 10px;
  background: var(--ui-border-accented);
}

/* Orthogonal hairline fork */
.wires {
  display: block;
  width: 120px;
  height: 320px;
  overflow: visible;
}

.wire {
  fill: none;
  stroke-width: 2;
}

.pass-wire {
  stroke: var(--ui-border-accented);
}

.fail-wire {
  stroke: var(--deck-factory);
}

.pass-tip {
  fill: var(--ui-border-accented);
}

.fail-tip {
  fill: var(--deck-factory);
}

.node-sq {
  fill: var(--ui-text-highlighted);
}

/* Right outcomes */
.outcomes {
  display: grid;
  gap: var(--deck-s-6);
  padding-left: var(--deck-s-6);
}

.branch {
  display: grid;
  gap: var(--deck-s-4);
  --cell-h: 24px;
  --cell-gap: 6px;
}

.branch.divided {
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

.b-head {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.sq {
  flex: none;
  display: block;
  width: 20px;
  height: 20px;
}

.sq.pass {
  background: var(--deck-pass);
}

.sq.fail {
  background: var(--deck-fail);
}

.b-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.b-stat {
  margin: 0;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  line-height: 1;
}

.b-stat b {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-card);
}

.b-stat.hot b {
  color: var(--deck-factory);
}
</style>
