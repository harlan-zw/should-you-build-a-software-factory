<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Automations = deterministic TypeScript runs first (returning null = 0 LLM tokens when healthy)
 * and only returns { prompt, context, outputs } to wake an agent when something is wrong.
 */
const checks = ['CI', 'Sentry', 'User feedback', 'Health checks', 'Deps']

const code = `export default async function ciWatch(ctx) {
  const failed = await ctx.gh.failedRuns()

  if (!failed.length)
    return null // 0 tokens · done

  return {
    prompt: 'Investigate CI failure and open a fix PR',
    context: { logs: await ctx.gh.logs(failed[0]) },
    outputs: ['open_pr', 'upsert_issue'],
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
    <!-- Left: crisp pseudo-TypeScript showing the return null vs return { prompt, context, outputs } contract -->
    <div class="code-col deck-rise">
      <DeckSnippet
        class="auto-snippet"
        path="automations/ci-watch.ts"
        lang="ts"
        :code="code"
        :focus="[4, 5]"
        tone="pass"
      />
      <p class="signals">
        <span v-for="item in checks" :key="item" class="signal">{{ item }}</span>
      </p>
    </div>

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
  grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.78fr);
  align-items: center;
  gap: var(--deck-s-7);
  width: 100%;
  margin-top: var(--deck-s-5);
}

.code-col {
  display: grid;
  gap: var(--deck-s-4);
  min-width: 0;
}

.auto-snippet {
  --snippet-fs: 24px;
}

.signals {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-3);
  margin: 0;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.signal {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.signal + .signal::before {
  content: '·';
  color: var(--ui-text-dimmed);
}

/* Right outcomes */
.outcomes {
  display: grid;
  gap: var(--deck-s-6);
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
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
