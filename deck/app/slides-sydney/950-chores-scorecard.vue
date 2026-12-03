<script setup lang="ts">
import { defineSlide } from '#imports'
import rates from '../../../data/prompts/chore-rates-2026-12-01.json'
import prompts from '../../../data/prompts/prompt-patterns-2026-12-01.json'

/** The six chores from "Babysitting PRs, CI and check-ins", grouped by what they were babysitting. */
const groups = [
  { title: 'Babysitting CI', chores: ['fix lint', 'failing CI'] },
  { title: 'Review', chores: ['adversarial review', 'address review comments'] },
  { title: 'Shipping', chores: ['rebase and fix conflicts', 'make a PR'] },
] as const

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

const rows = groups.map(group => ({
  title: group.title,
  chores: group.chores.map((name) => {
    const row = rates.rows.find(row => row.chore === name)!
    const phrasing = prompts.chores.rows.find(row => row.chore === name)!.phrasing
    const before = row.codexBefore!
    const after = row.codexAfter!
    return { name, phrasing, before: rate(before), after: rate(after), verdict: verdict(before, after) }
  }),
}))

defineSlide({
  title: 'Did the chores go away?',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    Did the chores go away?
  </DeckHeading>
  <div class="groups">
    <section v-for="(group, index) in rows" :key="group.title" class="group deck-panel deck-rise" :style="{ '--i': index }">
      <h3 class="deck-card-title">
        {{ group.title }}
      </h3>
      <div v-for="chore in group.chores" :key="chore.name" class="chore" :data-verdict="chore.verdict">
        <q class="phrasing" data-owner="human">{{ chore.phrasing }}</q>
        <p class="change">
          <span class="deck-fig was">{{ chore.before }}</span>
          <span class="arrow" aria-hidden="true">→</span>
          <span class="deck-fig now">{{ chore.after }}</span>
        </p>
        <p class="verdict">
          <DeckOwnerMark :owner="chore.verdict === 'Gone' || chore.verdict === 'Halved' ? 'factory' : 'neutral'" :size="24" />
          {{ chore.verdict }}
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-5);
}

.group {
  display: grid;
  align-content: start;
  gap: var(--deck-s-6);
  padding: var(--deck-s-6);
}

.chore {
  display: grid;
  gap: var(--deck-s-2);
}

.phrasing {
  color: var(--tone);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
  line-height: 1.2;
}

.phrasing::before,
.phrasing::after {
  color: var(--ui-text-dimmed);
}

.change {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
  font-size: var(--deck-fs-stat);
  line-height: 1;
}

.was {
  color: var(--ui-text-dimmed);
}

.arrow {
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-lead);
}

.now {
  color: var(--ui-text-highlighted);
}

.verdict {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  font-weight: 620;
}

.chore[data-verdict='Gone'] .verdict,
.chore[data-verdict='Halved'] .verdict {
  color: var(--ui-text-highlighted);
}
</style>
