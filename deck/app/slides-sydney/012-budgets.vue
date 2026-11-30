<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const { payback } = snapshot
const byRole = new Map(payback.roles.map(role => [role.role, role]))
const gate = byRole.get('adversarial_review')!.estimatedUsd + byRole.get('review_fix')!.estimatedUsd
const findWork = payback.routinesEstimatedUsd + byRole.get('issue_work')!.estimatedUsd
const gateShare = Math.round(gate / payback.estimatedUsd * 100)
const findShare = Math.round(findWork / payback.estimatedUsd * 100)

const budgets = [
  { icon: 'i-lucide-coins', title: 'Money', detail: 'Tokens, plans, CI minutes, hardware' },
  { icon: 'i-lucide-brain', title: 'Attention', detail: 'My review time and merge calls' },
  { icon: 'i-lucide-timer', title: 'Speed', detail: 'How long a fix waits before it ships' },
]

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
  <div class="grid gap-12">
    <div class="hook deck-panel deck-rise">
      <div class="share">
        <b class="deck-num text-[var(--deck-factory)]">{{ gateShare }}%</b>
        <span class="deck-label">of last week's quota checked work before I merged it</span>
      </div>
      <div class="share">
        <b class="deck-num text-[var(--deck-human)]">{{ findShare }}%</b>
        <span class="deck-label">found the work in the first place</span>
      </div>
    </div>
    <ul class="budgets">
      <li v-for="(budget, index) in budgets" :key="budget.title" class="budget deck-panel deck-rise" :style="{ '--i': index + 1 }">
        <UIcon :name="budget.icon" class="budget-icon" aria-hidden="true" />
        <strong>{{ budget.title }}</strong>
        <span class="deck-label">{{ budget.detail }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.hook {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 64px;
  padding: 40px 48px;
}

.share {
  display: flex;
  align-items: center;
  gap: 32px;
}

.share b {
  font-size: 120px;
  line-height: 1;
}

.share .deck-label {
  font-size: 32px;
  text-wrap: balance;
}

.budgets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.budget {
  display: grid;
  gap: 12px;
  padding: 36px 40px;
}

.budget-icon {
  color: var(--deck-factory);
  font-size: 56px;
}

.budget strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 52px;
  font-weight: 650;
  line-height: 1.1;
}

.budget .deck-label {
  font-size: 28px;
}
</style>
