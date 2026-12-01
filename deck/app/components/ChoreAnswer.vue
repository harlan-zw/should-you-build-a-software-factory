<script setup lang="ts">
import { computed } from 'vue'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import rates from '../../../data/prompts/chore-rates-2026-12-01.json'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

/**
 * One chore group from "Babysitting PRs, CI and check-ins", answered on click: what I still
 * typed (amber, it is mine) beside what the factory did (its own numbers).
 * The slide shows the question first; the answer appears on the first click.
 */
const { chores, factory } = defineProps<{
  /** Chore names from data/prompts/chore-rates-2026-12-01.json. */
  chores: string[]
  factory: { value: string, label: string }[]
}>()

const click = useDeckClickCount()

type Verdict = 'Gone' | 'Halved' | 'Same' | 'Up'

/** Codex alone is the fair check: the mix of tools changes at the cutoff. */
function verdict(before: number, after: number): Verdict {
  const ratio = after / before
  if (ratio <= 0.25)
    return 'Gone'
  if (ratio <= 0.6)
    return 'Halved'
  return ratio <= 1.25 ? 'Same' : 'Up'
}

const rate = (value: number) => value.toFixed(1).replace(/\.0$/, '')

const rows = computed(() => chores.map((name) => {
  const row = rates.rows.find(row => row.chore === name)!
  const phrasing = prompts.chores.rows.find(row => row.chore === name)!.phrasing
  return { name, phrasing, before: rate(row.codexBefore!), after: rate(row.codexAfter!), verdict: verdict(row.codexBefore!, row.codexAfter!) }
}))
</script>

<template>
  <div class="answer" :data-on="click >= 1 || undefined" :aria-hidden="click < 1">
    <ul class="typed">
      <li v-for="row in rows" :key="row.name" class="chore" :data-verdict="row.verdict">
        <q class="phrasing" data-owner="human">{{ row.phrasing }}</q>
        <p class="change">
          <span class="deck-fig was">{{ row.before }}</span>
          <span class="arrow" aria-hidden="true">→</span>
          <span class="deck-fig now">{{ row.after }}</span>
          <span class="verdict">
            <DeckOwnerMark :owner="row.verdict === 'Gone' || row.verdict === 'Halved' ? 'factory' : 'neutral'" :size="28" />
            {{ row.verdict }}
          </span>
        </p>
      </li>
    </ul>
    <ul class="factory">
      <li v-for="stat in factory" :key="stat.label" class="stat">
        <b class="deck-fig">{{ stat.value }}</b>
        <span>{{ stat.label }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.answer {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: var(--deck-s-8);
  align-items: start;
  opacity: 0;
  translate: 0 var(--deck-s-4);
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.answer[data-on] {
  opacity: 1;
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .answer {
    transition: none;
  }
}

.typed,
.factory {
  display: grid;
  gap: var(--deck-s-7);
}

.chore {
  display: grid;
  gap: var(--deck-s-3);
}

.phrasing {
  color: var(--tone);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-card);
  line-height: 1.2;
}

.phrasing::before,
.phrasing::after {
  color: var(--ui-text-dimmed);
}

.change {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-4);
  font-size: var(--deck-fs-stat);
  line-height: 1;
}

.was,
.arrow {
  color: var(--ui-text-dimmed);
}

.arrow {
  font-size: var(--deck-fs-lead);
}

.now {
  color: var(--ui-text-highlighted);
}

.verdict {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  margin-left: var(--deck-s-5);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
  font-weight: 620;
}

.chore[data-verdict='Gone'] .verdict,
.chore[data-verdict='Halved'] .verdict {
  color: var(--ui-text-highlighted);
}

.stat {
  display: grid;
  gap: var(--deck-s-1);
}

.stat b {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat-lg);
  line-height: 1;
}

.stat span {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
}
</style>
