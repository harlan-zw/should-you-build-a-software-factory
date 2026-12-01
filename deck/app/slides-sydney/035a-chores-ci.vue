<script setup lang="ts">
import { defineSlide } from '#imports'

/** What the factory did for this group, 15 August to 29 November 2026. Sources in the notes. */
const factory = [
  { value: '103', label: 'merges from CI review' },
  { value: '61', label: 'broken main branches repaired' },
]

defineSlide({
  title: 'Did I stop babysitting CI?',
  chapter: 'So what',
  clicks: 1,
  notes: `8:15 → 8:45

Ask the question and let it sit. Click for the answer: my prompts on the left, the factory on the right.

Say
Did I stop babysitting CI? Half. "Fix lint issues" is gone. I just stopped asking. But I still typed "CI is failing" just as often. The factory merged 103 fixes from its CI review, and repaired a broken main branch 61 times. CI kept breaking anyway.

If asked
CI review is a scheduled job that reads failing and flaky checks. A broken main branch is repaired before any other work starts. A lint hook has run in my agents since May, so the lint drop is not all the factory. The prompt numbers are per 1,000 prompts I typed in Codex, before and after 15 August 2026. After the cutoff, prompts about building these features match too, so the after numbers run high.

Sources
data/prompts/chore-rates-2026-12-01.json, data/factory/agent-2026-11-30.json, and EVIDENCE.md E22 and E31.`,
})
</script>

<template>
  <DeckHeading size="lg">
    Did I stop babysitting CI?
  </DeckHeading>
  <ChoreAnswer :chores="['fix lint', 'failing CI']" :factory />
</template>
