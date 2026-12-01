<script setup lang="ts">
import { defineSlide } from '#imports'

/** What the factory did for this group, 15 August to 29 November 2026. Sources in the notes. */
const factory = [
  { value: '8,107', label: 'Review runs' },
  { value: '1,106', label: 'fixes pushed by Repair' },
]

defineSlide({
  title: 'Did I stop asking for reviews?',
  chapter: 'So what',
  clicks: 1,
  notes: `8:15 → 8:45

Ask the question and let it sit. Click for the answer: my prompts on the left, the factory on the right.

Say
Did I stop asking for reviews? Mostly. "Do adversarial review" halved. Review ran over eight thousand times, and Repair pushed over a thousand fixes. But "fix all comments" went up. Somebody still had to read what Review found.

If asked
In the last two weeks of November, 41% of Repair's agent turns were wasted: they ended without a fix that landed. The prompt numbers are per 1,000 prompts I typed in Codex, before and after 15 August 2026. After the cutoff, prompts about building these features match too, so the after numbers run high.

Sources
data/prompts/chore-rates-2026-12-01.json, data/factory/agent-2026-11-30.json, and EVIDENCE.md E22 and E31.`,
})
</script>

<template>
  <DeckHeading size="lg">
    Did I stop asking for reviews?
  </DeckHeading>
  <ChoreAnswer :chores="['adversarial review', 'address review comments']" :factory />
</template>
