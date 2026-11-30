<script setup lang="ts">
import { defineSlide } from '#imports'
import ruleDocs from '../../../data/trees/talk-evidence/eslint/no-test-file-reads.md?raw'

const [, fileRead, boundaryCall] = ruleDocs.split('```ts\n').map(section => section.split('```')[0]!)
const fileAssertion = fileRead!.trimEnd().split('\n').at(-1)!
const behaviourCheck = boundaryCall!.replace('// Good\n', '')

defineSlide({
  title: 'The tests passed without proving much',
  chapter: 'What I bought',
  loop: 'code',
  notes: `7:15 → 8:15

Point to the unit-tests Skill, then compare both tests. Finish on the lint rule.

Say
I kept seeing tests that passed while the behaviour could still be wrong.

The left test looks for a function name in the source. It would pass even if the function accepted a path it should reject. The right test calls the function and checks the result. That's what I mean by checkable. I asked for this in a shared skill and added a lint rule.

What happens when two checked changes touch the same code?

Sources
Saved examples in no-test-file-reads.md and EVIDENCE.md E17.
https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills/unit-tests`,
})
</script>

<template>
  <DeckHeading size="md">
    The tests passed without proving much
  </DeckHeading>
  <div class="grid gap-10">
    <div class="comparison">
      <div class="grid gap-5 deck-rise">
        <p class="verdict" data-tone="fail">
          <UIcon name="i-lucide-circle-x" aria-hidden="true" />
          Checks the file text
        </p>
        <DeckSnippet :code="fileAssertion" path="no-test-file-reads.md" tone="fail" :start-line="13" :focus="[13]" caption="File-read assertion in no-test-file-reads.md" />
        <p class="deck-label">
          Still passes if <code class="font-mono">resolvePath</code> accepts a path it should reject.
        </p>
      </div>
      <div class="grid gap-5 deck-rise" :style="{ '--i': 1 }">
        <p class="verdict" data-tone="pass">
          <UIcon name="i-lucide-circle-check" aria-hidden="true" />
          Checks the returned result
        </p>
        <DeckSnippet :code="behaviourCheck" path="no-test-file-reads.md" tone="pass" :start-line="20" :focus="[21]" caption="Behaviour example in no-test-file-reads.md" />
      </div>
    </div>
    <div class="rule deck-panel deck-rise" :style="{ '--i': 2 }">
      <blockquote class="m-0 text-[34px] text-highlighted">
        “A unit test exercises an API. Input goes in, output gets asserted.”
      </blockquote>
      <span class="flex flex-wrap justify-end gap-3">
        <a href="https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills/unit-tests" target="_blank" rel="noopener noreferrer" class="deck-pill">unit-tests Skill</a>
        <a href="https://github.com/harlan-zw/eslint-plugin-harlanzw/blob/main/src/rules/no-test-file-reads.md" target="_blank" rel="noopener noreferrer" class="deck-pill">harlanzw/no-test-file-reads</a>
      </span>
    </div>
  </div>
</template>

<style scoped>
.comparison {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 48px;
}

.comparison :deep(pre) {
  font-size: 32px;
}

.comparison :deep(.snippet-line) {
  column-gap: 14px;
  overflow-wrap: normal;
}

.verdict {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--ui-text-highlighted);
  font-size: 38px;
  font-weight: 650;
}

.verdict[data-tone='fail'] :deep(svg) {
  color: var(--deck-fail);
}

.verdict[data-tone='pass'] :deep(svg) {
  color: var(--deck-pass);
}

.rule {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 28px 36px;
}
</style>
