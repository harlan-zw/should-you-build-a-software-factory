<script setup lang="ts">
import { defineSlide } from '#imports'
import ruleDocs from '../../../data/trees/talk-evidence/eslint/no-test-file-reads.md?raw'

const [, fileRead, boundaryCall] = ruleDocs.split('```ts\n').map(section => section.split('```')[0]!)
const fileAssertion = fileRead!.trimEnd().split('\n').at(-1)!
const behaviourCheck = boundaryCall!.replace('// Good\n', '')

defineSlide({
  title: 'The tests passed without proving much',
  chapter: 'What broke and what I changed',
  loop: 'code',
  notes: `6:00 → 7:00

Point to the unit-tests Skill, then compare both tests. Finish on the lint rule.

Say
I kept seeing tests that passed while the behaviour could still be wrong.

The left test looks for a function name in the source. It would pass even if the function accepted a path it should reject. The right test calls the function and checks the result. I asked for this in a shared skill and added a lint rule.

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
  <div class="grid gap-8">
    <blockquote class="m-0 border-y border-default py-5 text-[33px] text-highlighted">
      “A unit test exercises an API. Input goes in, output gets asserted.”
      <a
        href="https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills/unit-tests"
        target="_blank"
        rel="noopener noreferrer"
        class="ml-5 whitespace-nowrap font-mono text-[25px] text-primary underline underline-offset-8"
      >unit-tests Skill</a>
    </blockquote>
    <div class="comparison grid grid-cols-2 items-start gap-10">
      <div>
        <p class="mb-5 text-[35px] font-semibold text-toned">
          Checks the file text
        </p>
        <DeckSnippet :code="fileAssertion" path="File-read assertion in no-test-file-reads.md" :start-line="13" :focus="[13]" />
      </div>
      <div>
        <p class="mb-5 text-[35px] font-semibold text-highlighted">
          Checks the returned result
        </p>
        <DeckSnippet :code="behaviourCheck" path="Behaviour example in no-test-file-reads.md" :start-line="20" :focus="[21]" />
      </div>
    </div>
    <a
      href="https://github.com/harlan-zw/eslint-plugin-harlanzw/blob/main/src/rules/no-test-file-reads.md"
      target="_blank"
      rel="noopener noreferrer"
      class="w-fit font-mono text-[27px] text-primary underline underline-offset-8"
    >Enforced by harlanzw/no-test-file-reads</a>
  </div>
</template>

<style scoped>
.comparison :deep(pre) { font-size: 36px; }
.comparison :deep(.snippet-line) { column-gap: 12px; overflow-wrap: normal; }
</style>
