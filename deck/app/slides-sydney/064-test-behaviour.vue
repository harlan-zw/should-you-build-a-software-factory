<script setup lang="ts">
import { defineSlide } from '#imports'
import ruleDocs from '../../../data/trees/talk-evidence/eslint/no-test-file-reads.md?raw'

const [, fileRead, boundaryCall] = ruleDocs.split('```ts\n').map(section => section.split('```')[0]!)
const fileAssertion = fileRead!.trimEnd().split('\n').at(-1)!
const behaviourCheck = boundaryCall!.replace('// Good\n', '')

defineSlide({
  title: 'The tests passed without proving much',
  chapter: 'Review off',
  loop: 'code',
  notes: `14:15 → 14:55

Point to the unit-tests Skill, then compare both tests. Finish on the lint rule.

Say
Without a gate, the tests have to prove something. And I kept seeing tests that passed while the behaviour could still be wrong.

The left test looks for a function name in the source. It would pass even if the function accepted a path it should reject. The right test calls the function and checks the result. That's what I mean by checkable. I asked for this in a shared skill and added a lint rule. So here's what's next.

Sources
Saved examples in data/trees/talk-evidence/eslint/no-test-file-reads.md and EVIDENCE.md E17.
https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills/unit-tests`,
})
</script>

<template>
  <DeckHeading size="md">
    The tests passed without proving much
  </DeckHeading>
  <div class="grid gap-[var(--deck-s-7)]">
    <div class="comparison">
      <div class="side deck-rise">
        <p class="verdict" data-tone="fail">
          <span class="verdict-cell" aria-hidden="true" />
          Checks the file text
        </p>
        <DeckSnippet :code="fileAssertion" path="no-test-file-reads.md" tone="fail" :start-line="13" :focus="[13]" caption="File-read assertion in no-test-file-reads.md" />
        <p class="deck-label">
          Still passes if <code class="font-mono">resolvePath</code> accepts a path it should reject.
        </p>
      </div>
      <div class="side deck-rise" :style="{ '--i': 1 }">
        <p class="verdict" data-tone="pass">
          <span class="verdict-cell" aria-hidden="true" />
          Checks the returned result
        </p>
        <DeckSnippet :code="behaviourCheck" path="no-test-file-reads.md" tone="pass" :start-line="20" :focus="[21]" caption="Behaviour example in no-test-file-reads.md" />
      </div>
    </div>
    <figure class="deck-quote deck-rise" :style="{ '--i': 2 }">
      <blockquote>
        “A unit test exercises an API. Input goes in, output gets asserted.”
      </blockquote>
      <figcaption class="deck-quote-source">
        <a href="https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills/unit-tests" target="_blank" rel="noopener noreferrer"><DeckChip mono>unit-tests Skill</DeckChip></a>
        <a href="https://github.com/harlan-zw/eslint-plugin-harlanzw/blob/main/src/rules/no-test-file-reads.md" target="_blank" rel="noopener noreferrer"><DeckChip mono>harlanzw/no-test-file-reads</DeckChip></a>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.comparison {
  --snippet-fs: var(--deck-fs-body);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: var(--deck-s-7);
}

.side {
  display: grid;
  gap: var(--deck-s-4);
}

.comparison :deep(.snippet-line) {
  overflow-wrap: normal;
}

/* A failed or passed check: one flat red or green cell, the size of a capital. */
.verdict {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  line-height: 1.12;
}

.verdict-cell {
  flex: none;
  width: 0.62em;
  height: 0.62em;
}

.verdict[data-tone='fail'] .verdict-cell {
  background: var(--deck-fail);
}

.verdict[data-tone='pass'] .verdict-cell {
  background: var(--deck-pass);
}
</style>
