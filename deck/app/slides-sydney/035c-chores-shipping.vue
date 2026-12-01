<script setup lang="ts">
import { defineSlide } from '#imports'

/** What the factory did for this group, 15 August to 29 November 2026. Sources in the notes. */
const factory = [
  { value: '417', label: 'conflicts resolved' },
  { value: '5,128', label: 'runs to get there' },
]

defineSlide({
  title: 'Did I stop fixing conflicts?',
  chapter: 'So what',
  clicks: 1,
  notes: `8:35 → 9:05

Ask the question and let it sit. Click for the answer: my prompts on the left, the factory on the right.

Say
Did I stop fixing conflicts? No. I typed "fix the conflicts" about as often as before. The factory resolved 417 conflicts, but it took 5,128 runs to get there. And I made more PRs, not fewer, because I ship more now.

If asked
In the last two weeks of November, 68% of conflict resolution turns were wasted. The prompt numbers are per 1,000 prompts I typed in Codex, before and after 15 August 2026. After the cutoff, prompts about building these features match too, so the after numbers run high.

Sources
data/prompts/chore-rates-2026-12-01.json, data/factory/agent-2026-11-30.json, and EVIDENCE.md E22 and E31.`,
})
</script>

<template>
  <DeckHeading size="lg">
    Did I stop fixing conflicts?
  </DeckHeading>
  <ChoreAnswer :chores="['rebase and fix conflicts', 'make a PR']" :factory />
</template>
