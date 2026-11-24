<script setup lang="ts">
import type { DeckFlowStep } from '~/components/DeckFlow.vue'
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const number = new Intl.NumberFormat('en-AU')
const { work, pullRequests } = snapshot

const steps: DeckFlowStep[] = [
  { icon: 'i-simple-icons-github', title: 'Queue', detail: 'Triage your GitHub issue', owner: 'factory', stat: { value: number.format(work.issueTriage.runs), label: 'triage runs' } },
  { icon: 'i-lucide-git-branch', title: 'Code', detail: 'Edit in its own worktree', owner: 'factory', stat: { value: number.format(work.issueWork.runs), label: 'issue work runs' } },
  { icon: 'i-lucide-clipboard-check', title: 'Review ↔ Repair', detail: 'Check, fix, check again', owner: 'factory', stat: { value: number.format(work.review.runs), label: 'Review runs' } },
  { icon: 'i-lucide-git-merge', title: 'I decide', detail: 'Merge or wait', owner: 'me', stat: { value: number.format(pullRequests.merged), label: 'merged' } },
]

defineSlide({
  title: 'From your issue to my merge decision',
  chapter: 'Should you build one?',
  loop: 'factory',
  notes: `14:10 → 15:10

Trace the four steps once. Advance to the live board after the workflow.

Say
Your suggestion starts in GitHub. The queue needs a triage decision first. If it’s ready, the factory gives the agent its own checkout. Review can send findings back for Repair. I decide what merges. Now let’s see which of those steps actually happened for an issue from this room.

If asked
The counts under each step come from Harlan GitHub Agent Stats and the Journal, 15 August to 23 November. Each has its own unit. One issue can need several triage runs, and one PR can need several Reviews.

Sources
data/factory/agent-2026-11-24.json`,
})
</script>

<template>
  <DeckHeading size="md">
    From your issue to my merge decision
  </DeckHeading>
  <div class="grid gap-8">
    <DeckFlow :steps label="An audience suggestion enters GitHub, gets triaged, and moves through an isolated checkout and Review before a human merge decision" />
    <p class="deck-source deck-rise" :style="{ '--i': 5 }">
      Harlan GitHub Agent Stats and Journal · 15 Aug to 23 Nov 2026 · each count has its own unit
    </p>
  </div>
</template>
