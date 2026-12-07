<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Automations: deterministic pre-flight on Actions (0 LLM tokens when healthy),
 * brokered read-only `pulld tool` CLI inside the zero-secret sandbox, and verified safe outputs.
 */
const signals = ['Sentry', 'User feedback', 'Health checks', 'Deps']

const code = `export default defineAutomation({
  // 1. Pre-flight on GH Actions (has secrets)
  async collect(ctx) {
    const issues = await ctx.sentry.unresolved({ minEvents: 5 })
    return issues.length ? { issues } : null // 0 tokens
  },

  // 2. Brokered read-only CLI tools (agent has 0 secrets)
  allowedTools: ['sentry-trace', 'sentry-events'],
  prompt: 'Run \`pulld tool sentry-trace\` and fix the spike.',

  // 3. Verified writes only
  outputs: ['propose_patch', 'upsert_issue'],
})`

defineSlide({
  title: 'Automations',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Automations
  </DeckHeading>

  <div class="auto">
    <!-- Left: single self-contained Sentry automation showing collect -> brokered CLI tool -> safe outputs -->
    <div class="code-col deck-rise">
      <DeckSnippet
        class="auto-snippet"
        path="automations/sentry.ts"
        lang="ts"
        :code="code"
        :focus="[4, 5]"
        tone="pass"
      />
      <div class="meta-bar">
        <p class="signals">
          <span v-for="item in signals" :key="item" class="signal">{{ item }}</span>
        </p>
        <span class="cli-tag">CLI &gt; MCP · 0 schema bloat</span>
      </div>
    </div>

    <!-- Right: 3-stage flow showing the security boundary (who holds secrets vs who runs the LLM) -->
    <ol class="flow deck-rise" :style="{ '--i': 0.3 }" aria-label="Three-step automation run: Pre-flight on GitHub Actions with secrets, Brokered read-only CLI in zero-secret sandbox, and Verified safe outputs back on GitHub Actions">
      <li class="step deck-panel">
        <div class="step-head">
          <span class="step-num pass">1</span>
          <strong class="step-title">Pre-flight</strong>
          <span class="env-chip secret">GH Actions · secrets</span>
        </div>
        <p class="step-detail">
          <b class="ok">0 tokens</b> when healthy · runs <code>collect()</code>
        </p>
      </li>

      <li class="arrow" aria-hidden="true">
        ↓
      </li>

      <li class="step deck-panel" data-owner="factory">
        <div class="step-head">
          <span class="step-num factory">2</span>
          <strong class="step-title">Brokered CLI</strong>
          <span class="env-chip">Sandbox · 0 secrets</span>
        </div>
        <p class="step-detail">
          <code>pulld tool sentry-trace --json</code>
        </p>
        <p class="step-sub">
          Read-only via Relay WS · secrets scrubbed
        </p>
      </li>

      <li class="arrow" aria-hidden="true">
        ↓
      </li>

      <li class="step deck-panel">
        <div class="step-head">
          <span class="step-num factory">3</span>
          <strong class="step-title">Safe outputs</strong>
          <span class="env-chip secret">GH Actions · verified</span>
        </div>
        <p class="step-detail">
          <code>propose_patch</code> · <code>upsert_issue</code>
        </p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.auto {
  display: grid;
  grid-template-columns: minmax(0, 1.36fr) minmax(0, 0.84fr);
  align-items: center;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-4);
}

.code-col {
  display: grid;
  gap: var(--deck-s-3);
  min-width: 0;
}

.auto-snippet {
  --snippet-fs: 21px;
}

.meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
  font-family: var(--font-mono);
  font-size: 18px;
}

.signals {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0;
  color: var(--ui-text-toned);
}

.signal {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.signal + .signal::before {
  content: '·';
  color: var(--ui-text-dimmed);
}

.cli-tag {
  color: var(--deck-factory);
  white-space: nowrap;
}

/* Right 3-step boundary flow */
.flow {
  display: grid;
  gap: 12px;
  min-width: 0;
}

.step {
  display: grid;
  gap: 10px;
  padding: 20px 24px;
}

.step[data-owner='factory'] {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-factory) 8%, var(--ui-bg-elevated));
}

.step-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.step-num {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 7px;
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
}

.step-num.pass {
  background: color-mix(in oklab, var(--deck-pass) 18%, transparent);
  color: var(--deck-pass);
}

.step-num.factory {
  background: color-mix(in oklab, var(--deck-factory) 20%, transparent);
  color: var(--deck-factory);
}

.step-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 28px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.env-chip {
  margin-left: auto;
  padding: 5px 11px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 8px;
  background: var(--ui-bg);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
  line-height: 1;
  white-space: nowrap;
}

.env-chip.secret {
  border-color: color-mix(in oklab, var(--deck-human) 42%, var(--ui-border));
  color: var(--deck-human);
}

.step-detail {
  margin: 0;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 19px;
  line-height: 1.3;
}

.step-detail code {
  color: var(--ui-text-highlighted);
}

.step-detail .ok {
  color: var(--deck-pass);
  font-weight: 700;
}

.step-sub {
  margin: 0;
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 16px;
  line-height: 1.25;
}

.arrow {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 24px;
  line-height: 0.9;
  text-align: center;
}
</style>
