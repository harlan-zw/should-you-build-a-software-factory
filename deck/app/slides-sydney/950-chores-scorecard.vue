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
  notes: `Spare. Cut from the main run on 1 December 2026: three question slides now ask about each group in turn. Kept for its visual.

Same six prompts as the babysitting slide. Read each group left to right, then the verdicts.

Say
Remember the prompts I kept typing? Here they are again, before and after the factory. Fix lint issues: gone. Do adversarial review: about half. The rest stayed the same, or went up. I still typed "CI is failing" and "fix the conflicts" as often as before. Why? Because the factory kept breaking, and I kept fixing it.

If asked
Each number is prompts per 1,000 I typed in Codex, before and after 15 August 2026. Codex is the fair check because it is the one tool I used heavily on both sides. After the cutoff, prompts about building the factory's review, conflict and CI features match these patterns too, so the after rates run high. "Make a PR" went up because I ship more PRs by hand with agents now.

Sources
data/prompts/chore-rates-2026-12-01.json, from scripts/count-chore-prompts.ts --rates, and EVIDENCE.md E31.`,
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
