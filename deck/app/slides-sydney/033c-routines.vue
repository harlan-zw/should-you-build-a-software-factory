<script setup lang="ts">
import { defineSlide } from '#imports'

const code = `export const secrets = ['SENTRY_AUTH_TOKEN']

export const tools = {
  'sentry-issue': {
    args: { issueId: { type: 'string', required: true } },
    run: ({ issueId }, ctx) => sentry(\`/issues/\${issueId}/events/latest/\`, ctx),
  },
}

export default async function sentryCheckin(ctx) {
  const issues = await sentry(\`/projects/\${ctx.repository}/issues/\`, ctx)
  if (!issues.length) return null // 0 tokens

  return {
    prompt: 'Triage errors. Use \`pulld tool sentry-issue --issue-id <id>\`.',
    context: { issues },
    allowedTools: ['sentry-issue'],
    allowedOutputs: ['propose_patch', 'upsert_issue', 'comment'],
  }
}`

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
    <div class="code-col deck-rise">
      <DeckSnippet
        class="auto-snippet"
        path="automations/sentry.ts"
        lang="ts"
        :code="code"
        :focus="[12]"
        tone="pass"
      />
    </div>

    <ol class="flow deck-rise" :style="{ '--i': 0.25 }" aria-label="Three-step automation flow: 1 Pre-flight, 2 Brokered CLI, 3 Safe outputs">
      <li class="step deck-panel">
        <span class="step-num pass">1</span>
        <strong class="step-title">Pre-flight</strong>
      </li>

      <li class="arrow" aria-hidden="true">
        ↓
      </li>

      <li class="step deck-panel" data-owner="factory">
        <span class="step-num factory">2</span>
        <strong class="step-title">Brokered CLI</strong>
      </li>

      <li class="arrow" aria-hidden="true">
        ↓
      </li>

      <li class="step deck-panel">
        <span class="step-num factory">3</span>
        <strong class="step-title">Safe outputs</strong>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.auto {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: center;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-4);
}

.code-col {
  min-width: 0;
}

.auto-snippet {
  --snippet-fs: 20px;
}

.auto-snippet :deep(pre) {
  max-height: none;
  padding: var(--deck-s-3) 0;
  overflow: visible;
  line-height: 1.46;
}

.auto-snippet :deep(.snippet-line) {
  min-height: 1.46em;
}

.flow {
  display: grid;
  gap: 16px;
  min-width: 0;
}

.step {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 26px;
}

.step[data-owner='factory'] {
  border-color: color-mix(in oklab, var(--deck-factory) 50%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-factory) 8%, var(--ui-bg-elevated));
}

.step-num {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 20px;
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
  font-size: 32px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.arrow {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 26px;
  line-height: 0.9;
  text-align: center;
}
</style>
