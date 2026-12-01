<script setup lang="ts">
import type { DeckRailStation } from '~/components/DeckRail.vue'
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-30.json'

const number = new Intl.NumberFormat('en-AU')
const { work, pullRequests } = snapshot

const steps: DeckRailStation[] = [
  { title: 'Queue', detail: 'Triage the GitHub issue', owner: 'factory', stat: { value: number.format(work.issueTriage.runs), label: 'triage runs' } },
  { title: 'Code', detail: 'Edit in its own worktree', owner: 'factory', stat: { value: number.format(work.issueWork.runs), label: 'issue work runs' } },
  { title: 'Review ↔ Repair', detail: 'Check, fix, check again', owner: 'factory', loop: true, stat: { value: number.format(work.review.runs), label: 'Review runs' } },
  { title: 'I decide', detail: 'Merge or wait', owner: 'human', stat: { value: number.format(pullRequests.merged), label: 'merged' } },
]

defineSlide({
  title: 'From an issue to my merge decision',
  chapter: 'The factory',
  loop: 'factory',
  notes: `4:10 → 4:50

The room console QR stays in the corner. Trace the four steps once. Finish on "I decide".

Say
Here's how it runs. An issue starts in GitHub. The queue needs a triage decision first. If it's ready, the factory gives the agent its own checkout. Review can send findings back for Repair. I decide what merges. I turned it on on 15 August. Five days later, I got a message.

If asked
The counts under each step come from Harlan GitHub Agent Stats and the Journal, 15 August to 29 November. Each has its own unit. One issue can need several triage runs, and one PR can need several Reviews. The factory merges auto-merge-labelled, low-judgement PRs itself: 44 public PRs. A person merges everything else.

Sources
data/factory/agent-2026-11-30.json`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="md">
    From an issue to my merge decision
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-8)]">
    <DeckRail :stations="steps" label="An issue enters GitHub, gets triaged, and moves through an isolated checkout and Review before a human merge decision" />
    <p class="deck-source deck-rise" :style="{ '--i': 5 }">
      Harlan GitHub Agent Stats and Journal · 15 Aug to 29 Nov 2026 · each count has its own unit
    </p>
  </div>
</template>
