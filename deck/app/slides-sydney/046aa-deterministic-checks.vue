<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Deterministic application-layer health checks (@harlan-zw/nuxt-checkin) paired with
 * pulld codemode automations (automations.yml@v0): code verifies state first (0 LLM tokens when healthy),
 * and only failing checks, Sentry errors, or user feedback wake the factory into a Repair PR.
 */
interface CheckRow {
  name: string
  detail: string
  state: 'pass' | 'fail'
}

const checks: CheckRow[] = [
  { name: 'D1 & queues', detail: 'depth · latency', state: 'pass' },
  { name: 'Catalog', detail: 'freshness', state: 'pass' },
  { name: 'Sentry', detail: 'new errors', state: 'fail' },
  { name: 'User feedback', detail: 'new reports', state: 'fail' },
]

defineSlide({
  title: 'Code first, prompt on failure',
  chapter: 'Lessons',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="factory" mono size="meta">
    nuxt-checkin · automations
  </DeckChip>

  <DeckHeading size="md">
    Code first, prompt on failure
  </DeckHeading>

  <div class="split">
    <!-- Left: deterministic app-layer checks -->
    <section class="checks deck-rise" aria-label="Deterministic application-layer checks in checks/external: D1 and queues, Catalog freshness, Sentry errors, and custom user feedback; coverage-aware so missing evidence never reads as pass">
      <header class="sec-head">
        <span class="deck-eyebrow">App layer</span>
        <code class="path">checks/external/*.ts</code>
      </header>

      <ol class="rows">
        <li
          v-for="(check, index) in checks"
          :key="check.name"
          class="row deck-rise"
          :style="{ '--i': index * 0.12 }"
        >
          <span class="sq" :data-state="check.state" aria-hidden="true" />
          <strong class="name">{{ check.name }}</strong>
          <code class="detail">{{ check.detail }}</code>
        </li>
      </ol>

      <p class="foot">
        coverage-aware · missing ≠ pass
      </p>
    </section>

    <!-- Right: two-branch automation gate -->
    <section class="branches deck-rise" :style="{ '--i': 0.25 }" aria-label="Automation branches: all checks green returns null or closeStateIssue using 0 tokens; any failing or incomplete check returns prompt and context to open a Repair PR">
      <div class="branch">
        <div class="b-head">
          <span class="deck-eyebrow">all green (exit 0)</span>
          <DeckChip owner="neutral" mono size="meta">
            return null / closeStateIssue
          </DeckChip>
        </div>
        <DeckStat value="0" unit=" tokens" size="md" owner="neutral" />
        <DeckCellBar :value="0" :max="12" :cells="12" owner="neutral" label="0 LLM tokens spent when healthy" />
      </div>

      <div class="branch divided">
        <div class="b-head">
          <span class="deck-eyebrow hot">fail or incomplete (1/2)</span>
          <DeckChip owner="factory" mono size="meta">
            return { prompt, context }
          </DeckChip>
        </div>
        <DeckStat value="→ Repair PR" size="md" owner="factory" />
        <DeckCellBar :value="12" :max="12" :cells="12" owner="factory" label="Agent wakes and opens a Repair PR" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  width: 100%;
  margin-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border-accented);
}

.checks {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--deck-s-5);
  padding: var(--deck-s-6) var(--deck-s-7) var(--deck-s-4) 0;
  border-right: 1px solid var(--ui-border);
}

.sec-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-4);
}

.path {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.rows {
  display: grid;
  border-top: 1px solid var(--ui-border);
}

.row {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-5);
  padding: var(--deck-s-4) 0;
  border-bottom: 1px solid var(--ui-border);
}

.sq {
  display: block;
  width: 20px;
  height: 20px;
}

.sq[data-state='pass'] {
  background: var(--deck-pass);
}

.sq[data-state='fail'] {
  background: var(--deck-fail);
}

.name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
}

.detail {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}

.foot {
  margin: 0;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

/* Right branches */
.branches {
  display: grid;
  align-content: center;
  gap: var(--deck-s-6);
  padding: var(--deck-s-6) 0 var(--deck-s-4) var(--deck-s-7);
}

.branch {
  display: grid;
  gap: var(--deck-s-4);
  --cell-h: 22px;
  --cell-gap: 6px;
}

.branch.divided {
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

.b-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
}

.hot {
  color: var(--deck-factory);
}

.branch :deep(.deck-fig) {
  line-height: 1;
}

.branch.divided :deep(.deck-fig) {
  color: var(--deck-factory);
}
</style>
