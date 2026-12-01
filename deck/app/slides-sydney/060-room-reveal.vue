<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const { payback } = snapshot
const byRole = new Map(payback.roles.map(role => [role.role, role]))
const share = (usd: number) => Math.round(usd / payback.estimatedUsd * 100)

const review = share(byRole.get('adversarial_review')!.estimatedUsd)
const repair = share(byRole.get('review_fix')!.estimatedUsd)
const live = share(payback.routinesEstimatedUsd)
const issue = share(byRole.get('issue_work')!.estimatedUsd)
// My Live fixes row is all routine spend. My Don't spend row is conflicts, baseline repair and triage: spent, not held back.
const actual = { review, repair, live, issue, hold: 100 - review - repair - live - issue }

defineSlide({
  title: 'You vs me',
  chapter: 'What it cost',
  notes: `11:00 → 11:55

Let the bars land. Read the room's pre-merge share, then mine. Then split by who runs a factory.

Say
Here's how you split it. And here's me: three quarters on Review alone. People who already run a factory put [read the number] on the gate. I put more than eight in ten dollars there. So what does that gate buy me, and what does it cost me in speed?

If asked
My "Live fixes" row is all routine spend: check-ins, Sentry and CI review, plus dependency updates and other checks. My "Don't spend" row is conflict resolution, baseline repair and triage. That money was spent, not held back. My split is the 17 to 29 November Payback window, as a share of list-price spend. API list price; I pay flat plans.

If the console is down
Show my bars only. Say: "Most people I ask guess under half."

Sources
data/factory/agent-2026-11-30.json. Room responses from this session only.`,
})
</script>

<template>
  <DeckHeading size="md">
    You vs me
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-4)]">
    <RoomBudgetBars :actual by-factory open="closed" class="deck-rise" />
    <p class="deck-source deck-rise" :style="{ '--i': 2 }">
      Me: share of list-price spend, 17 to 29 Nov 2026 · my Live fixes row is all routines, including dependency updates and other checks · my Don't spend row is conflicts, baseline repair and triage
    </p>
  </div>
</template>
