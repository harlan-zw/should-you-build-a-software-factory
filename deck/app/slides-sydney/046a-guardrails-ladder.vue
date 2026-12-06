<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Mechanical guardrails beat prose instructions: an ascending 4-step ladder from
 * soft advice (AGENTS.md) up to lint hooks, compile-time Result types, and prod backstops.
 */
interface Rung {
  level: number
  title: string
  icon: string
  tag: string
  sample: string
  tone: 'soft' | 'factory' | 'strong' | 'human'
}

const rungs: Rung[] = [
  {
    level: 1,
    title: 'AGENTS.md',
    icon: 'i-lucide-file-text',
    tag: 'Advice',
    sample: 'No silent catches',
    tone: 'soft',
  },
  {
    level: 2,
    title: 'ESLint + hook',
    icon: 'i-lucide-shield-alert',
    tag: 'PostToolUse',
    sample: '.catch(() => null) ✕',
    tone: 'factory',
  },
  {
    level: 3,
    title: 'Result<T, E>',
    icon: 'i-lucide-braces',
    tag: 'Compile-time',
    sample: 'err(PaymentError)',
    tone: 'strong',
  },
  {
    level: 4,
    title: 'Sentry + checks',
    icon: 'i-simple-icons-sentry',
    tag: 'Backstop',
    sample: 'prod → Fix PR',
    tone: 'human',
  },
]

defineSlide({
  title: 'Enforce rules mechanically',
  chapter: 'Takeaways',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Enforce rules mechanically
  </DeckHeading>

  <ol class="ladder" aria-label="Four escalating guardrail levels: 1 AGENTS.md advice, 2 ESLint rule and PostToolUse hook catching silent catches, 3 compile-time Result error types, and 4 Sentry and health checks backstop">
    <li
      v-for="(rung, index) in rungs"
      :key="rung.title"
      class="rung deck-rise"
      :style="{ '--i': index * 0.2, '--step': rung.level }"
    >
      <div class="card deck-panel" :data-tone="rung.tone">
        <div class="card-top">
          <span class="pips" :aria-label="`Enforcement strength ${rung.level} of 4`">
            <span v-for="n in 4" :key="n" class="pip" :data-on="n <= rung.level || undefined" :data-tone="rung.tone" />
          </span>
          <span class="tag" :data-tone="rung.tone">{{ rung.tag }}</span>
        </div>

        <div class="card-mid">
          <UIcon :name="rung.icon" class="rung-ico" :data-tone="rung.tone" aria-hidden="true" />
          <strong class="rung-title">{{ rung.title }}</strong>
        </div>

        <code class="sample" :data-tone="rung.tone">{{ rung.sample }}</code>
      </div>

      <span class="pillar" :data-tone="rung.tone" aria-hidden="true" />
    </li>
  </ol>
</template>

<style scoped>
.ladder {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: end;
  gap: var(--deck-s-5);
  width: 100%;
  height: 580px;
  margin-top: var(--deck-s-6);
}

.rung {
  display: grid;
  grid-template-rows: auto auto;
  gap: var(--deck-s-3);
}

.card {
  display: grid;
  gap: var(--deck-s-5);
  padding: var(--deck-s-5);
}

.card[data-tone='soft'] {
  border-style: dashed;
  opacity: 0.78;
}

.card[data-tone='factory'],
.card[data-tone='strong'] {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
}

.card[data-tone='human'] {
  border-color: color-mix(in oklab, var(--deck-human) 60%, var(--ui-border));
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.pips {
  display: inline-flex;
  gap: 5px;
}

.pip {
  width: 12px;
  height: 12px;
  border: 1.5px solid var(--ui-border-accented);
  border-radius: 3px;
}

.pip[data-on] {
  border-color: var(--ui-text-toned);
  background: var(--ui-text-toned);
}

.pip[data-on][data-tone='factory'],
.pip[data-on][data-tone='strong'] {
  border-color: var(--deck-factory);
  background: var(--deck-factory);
}

.pip[data-on][data-tone='human'] {
  border-color: var(--deck-human);
  background: var(--deck-human);
}

.tag {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.tag[data-tone='factory'],
.tag[data-tone='strong'] {
  color: var(--deck-factory);
}

.tag[data-tone='human'] {
  color: var(--deck-human);
}

.card-mid {
  display: flex;
  align-items: center;
  gap: 14px;
}

.rung-ico {
  flex: none;
  width: 34px;
  height: 34px;
  color: var(--ui-text-toned);
}

.rung-ico[data-tone='factory'],
.rung-ico[data-tone='strong'] {
  color: var(--deck-factory);
}

.rung-ico[data-tone='human'] {
  color: var(--deck-human);
}

.rung-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 32px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.sample {
  display: block;
  padding: 12px 14px;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  background: var(--ui-bg);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sample[data-tone='factory'] {
  color: var(--deck-fail);
}

.sample[data-tone='strong'] {
  color: var(--ui-text-highlighted);
}

.sample[data-tone='human'] {
  color: var(--deck-human);
}

.pillar {
  display: block;
  height: calc(var(--step) * 64px);
  border-radius: 12px 12px 4px 4px;
  border: 1px solid var(--ui-border);
  background: linear-gradient(180deg, color-mix(in oklab, var(--ui-text-dimmed) 18%, transparent), transparent);
}

.pillar[data-tone='factory'],
.pillar[data-tone='strong'] {
  border-color: color-mix(in oklab, var(--deck-factory) 45%, var(--ui-border));
  background: linear-gradient(180deg, color-mix(in oklab, var(--deck-factory) 26%, transparent), color-mix(in oklab, var(--deck-factory) 4%, transparent));
}

.pillar[data-tone='human'] {
  border-color: color-mix(in oklab, var(--deck-human) 50%, var(--ui-border));
  background: linear-gradient(180deg, color-mix(in oklab, var(--deck-human) 26%, transparent), color-mix(in oklab, var(--deck-human) 4%, transparent));
}
</style>
