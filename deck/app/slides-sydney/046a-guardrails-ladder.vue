<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/**
 * Mechanical guardrails beat prose instructions: a 4-column ascending square-cell
 * staircase from soft advice (AGENTS.md) up to lint hooks, compile-time Result types,
 * and automated prod backstops. All 4 rungs are mechanical/factory (zero amber).
 */
interface Rung {
  level: number
  title: string
  tag: string
  sample: string
  owner: Owner
  density?: 1 | 2 | 3
  fail?: boolean
}

const rungs: Rung[] = [
  {
    level: 1,
    title: 'AGENTS.md',
    tag: 'Advice',
    sample: 'No silent catches',
    owner: 'neutral',
  },
  {
    level: 2,
    title: 'ESLint + hook',
    tag: 'PostToolUse',
    sample: '.catch(() => null) ✕',
    owner: 'factory',
    density: 2,
    fail: true,
  },
  {
    level: 3,
    title: 'Result<T, E>',
    tag: 'Compile-time',
    sample: 'err(PaymentError)',
    owner: 'factory',
    density: 3,
  },
  {
    level: 4,
    title: 'Health + feedback',
    tag: 'Backstop',
    sample: 'Sentry / users → Repair PR',
    owner: 'factory',
  },
]

const colsPerTower = 6

defineSlide({
  title: 'Enforce rules mechanically',
  chapter: 'Lessons',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Enforce rules mechanically
  </DeckHeading>

  <ol class="ladder" aria-label="Four escalating mechanical guardrail levels: 1 AGENTS.md advice, 2 ESLint rule and PostToolUse hook catching silent catches, 3 compile-time Result error types, and 4 deterministic health checks, Sentry, and user feedback opening Repair PRs">
    <li
      v-for="(rung, index) in rungs"
      :key="rung.title"
      class="rung deck-rise"
      :style="{ '--i': index * 0.18 }"
    >
      <div class="meta">
        <DeckChip :owner="rung.owner" mono size="meta">
          {{ rung.tag }}
        </DeckChip>
        <strong class="rung-title">{{ rung.title }}</strong>
        <code class="sample" :data-fail="rung.fail || undefined" :data-soft="rung.owner === 'neutral' || undefined">{{ rung.sample }}</code>
      </div>

      <div
        class="tower"
        :style="{ '--rows': rung.level, '--cols': colsPerTower }"
        role="img"
        :aria-label="`Enforcement strength ${rung.level} of 4`"
      >
        <span
          v-for="n in rung.level * colsPerTower"
          :key="n"
          class="cell"
          :class="rung.owner === 'factory' ? 'deck-tex' : 'soft'"
          :data-d="rung.owner === 'factory' ? rung.density : undefined"
        />
      </div>
    </li>
  </ol>
</template>

<style scoped>
.ladder {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: end;
  gap: var(--deck-s-6);
  width: 100%;
  height: 540px;
  margin-top: var(--deck-s-6);
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border-accented);
}

.rung {
  display: grid;
  grid-template-rows: auto auto;
  gap: var(--deck-s-5);
}

.meta {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-3);
}

.rung-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.sample {
  padding-left: var(--deck-s-3);
  border-left: 2px solid var(--deck-factory);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  line-height: 1.3;
  white-space: nowrap;
}

.sample[data-soft] {
  border-left-color: var(--ui-border-accented);
  color: var(--ui-text-toned);
}

.sample[data-fail] {
  border-left-color: var(--deck-fail);
  color: var(--deck-fail);
}

.tower {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: 8px;
}

.cell {
  display: block;
  aspect-ratio: 1;
}

.cell.soft {
  border: 1px dashed var(--ui-border-accented);
  background: transparent;
}
</style>
