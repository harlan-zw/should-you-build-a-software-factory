<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const { payback } = snapshot
const byRole = new Map(payback.roles.map(role => [role.role, role]))
const gate = byRole.get('adversarial_review')!.estimatedUsd + byRole.get('review_fix')!.estimatedUsd
const findWork = payback.routinesEstimatedUsd + byRole.get('issue_work')!.estimatedUsd
const gateShare = Math.round(gate / payback.estimatedUsd * 100)
const findShare = Math.round(findWork / payback.estimatedUsd * 100)

// Money is the factory's spend. Attention and speed are a person's, so they are amber.
const budgets = [
  { owner: 'factory', title: 'Money', detail: 'Tokens, plans, CI minutes, hardware' },
  { owner: 'human', title: 'Attention', detail: 'My review time and merge calls' },
  { owner: 'human', title: 'Speed', detail: 'How long a fix waits before it ships' },
] as const

defineSlide({
  title: 'A software factory is a capital allocation problem',
  chapter: 'The question',
  notes: `0:20 → 1:00

Say the hook first. Then point across the three budgets.

Say
Last week, eighty-eight percent of my factory's quota went to checking work before I merged it. Seven percent went to the jobs that found the work in the first place.

That's the talk. A software factory is a capital allocation problem. I spend money to buy back two things I can't scale: my attention, and how fast a fix ships. The question is where to put the money.

If asked
Quota share comes from the 17 to 24 November UTC Payback window. Review plus Repair is 88%. Routines plus issue work is 7%. Conflict resolution, baseline repair and triage are the other 5%. The dollar figures are API list equivalents. I pay flat subscriptions, so the share of quota is the real number.

Sources
data/factory/agent-2026-11-24.json and EVIDENCE.md.`,
})
</script>

<template>
  <DeckHeading size="md">
    A software factory is a<br>capital allocation problem
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-7)]">
    <div class="hook">
      <DeckStat class="deck-rise" size="lg" :value="gateShare" unit="%" label="Review + Repair · share of quota" :share="gateShare">
        checked work before I merged it
      </DeckStat>
      <DeckStat class="deck-rise" :style="{ '--i': 1 }" size="lg" :value="findShare" unit="%" label="Routines + issue work · share of quota" :share="findShare">
        found the work in the first place
      </DeckStat>
    </div>
    <ul class="budgets">
      <li v-for="(budget, index) in budgets" :key="budget.title" class="budget deck-rise" :style="{ '--i': index + 2 }">
        <DeckChip :owner="budget.owner" class="deck-t-lead">
          {{ budget.title }}
        </DeckChip>
        <span class="deck-label">{{ budget.detail }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.hook {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--deck-s-8);
}

.budgets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-5);
}

.budget {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-3);
}
</style>
