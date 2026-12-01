<script setup lang="ts">
import type { DeckRailStation } from '~/components/DeckRail.vue'
import { defineSlide } from '#imports'

/** How it runs, not what it shipped: the counts wait for So what. */
const steps: DeckRailStation[] = [
  { title: 'Queue', detail: 'Triage the GitHub issue', owner: 'factory' },
  { title: 'Code', detail: 'Edit in its own worktree', owner: 'factory' },
  { title: 'Review ↔ Repair', detail: 'Check, fix, check again', owner: 'factory', loop: true },
  { title: 'I decide', detail: 'Merge or wait', owner: 'human' },
]

defineSlide({
  title: 'From an issue to my merge decision',
  chapter: 'Spare',
  loop: 'factory',
  notes: `Spare. Cut from the main run on 1 December 2026. Slide 12, The actual factory, now covers this flow. Kept for its visual.

The room console QR stays in the corner. Trace the four steps once. Finish on "I decide". No counts here: the results wait for So what.

Say
An issue starts in GitHub. The queue needs a triage decision first. If it's ready, the factory gives the agent its own checkout. Review can send findings back for Repair. I decide what merges. Here's what I see when I decide.

If asked
One issue can need several triage runs, and one PR can need several Reviews. The factory merges auto-merge-labelled, low-judgement PRs itself: 44 public PRs. A person merges everything else. The run counts are in So what.

Sources
EVIDENCE.md E22.`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="md">
    From an issue to my merge decision
  </DeckHeading>
  <DeckRail :stations="steps" label="An issue enters GitHub, gets triaged, and moves through an isolated checkout and Review before a human merge decision" />
</template>
