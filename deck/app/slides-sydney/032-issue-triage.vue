<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { defineSlide } from '#imports'

/** Routes and the Approval rule come from the agent's GLOSSARY: Issue triage, Issue work, Approval. */
const steps: DeckStep[] = [
  { n: 1, title: 'One route', detail: 'Ready, spec, needs info, or wait', owner: 'neutral' },
  { n: 2, title: 'Difficulty and impact', detail: 'Each out of 5, from the code', owner: 'neutral' },
  { n: 3, title: 'Outsiders wait for me', detail: 'Ready starts my own issues', owner: 'human' },
]

defineSlide({
  title: 'Triage comes first',
  chapter: 'How',
  loop: 'factory',
  notes: `5:35 → 6:10

Read the green line aloud. Point at the folded plan. Finish on the amber callout.

Say
Before any code, every issue gets triaged. One line: ready to implement, difficulty two out of five, impact three. Then a plan for the agent that will do the work, folded away. A Routine found this one, so ready means the factory just starts. If someone outside opens an issue, it waits for me to approve it.

If asked
The four routes are ready to implement, ready to spec, needs info, and wait to implement. Questions and ideas go to a discussion route instead. The triage comment is rewritten in place when the issue changes.

Sources
https://github.com/skilld-dev/skilld.dev/issues/764#issuecomment-7266720874, captured 1 December 2026.
harlan-agent-kit GLOSSARY.md: Issue triage, Issue work, Approval.`,
})
</script>

<template>
  <DeckHeading size="md">
    Triage comes first
  </DeckHeading>
  <div class="triage grid gap-[var(--deck-s-7)]">
    <DeckShot
      src="/sources/sydney/issue-triage-comment.png"
      alt="Harlan Agent Kit triage comment on skilld.dev issue 764: Ready to implement, difficulty 2 out of 5, impact 3 out of 5. Search hydration repeats the resolved-Skill count for every candidate from the same Repository. A folded plan for the implementing agent follows."
      :width="1464"
      :height="476"
      url="github.com/skilld-dev/skilld.dev/issues/764"
      class="shot deck-rise"
    />
    <DeckSteps :steps direction="row" />
  </div>
</template>

<style scoped>
.shot {
  width: 1300px;
  justify-self: center;
}
</style>
