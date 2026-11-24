<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'What I see before I merge',
  chapter: 'What broke and what I changed',
  loop: 'review',
  notes: `4:50 → 6:00

Read the fixed finding. Then point to READY and the human decision.

Say
On this Nuxt SEO PR, Review found a failed read that exposed internal request details. A separate Repair agent gave it a plain retry message. A fresh Review checked the repaired commit.

I can see which commit passed. I still review most PRs. When I have more than I can read, I cap new work.

The tests also have to prove something.

If asked
The screenshot shows a score of 95 for that Review. A human merge decision is still required. Changes to the head get a fresh Review.

Sources
Saved Nuxt SEO #655 Review. Harlan Agent Kit Review and Repair workflow.`,
})
</script>

<template>
  <DeckHeading size="md">
    What I see before I merge
  </DeckHeading>
  <figure class="mx-auto grid w-full max-w-[1530px] gap-6">
    <img
      src="/sources/trust-ideas/pr-ready-review.png"
      alt="Saved GitHub Review marked READY at 95 out of 100 after Repair. The comment says a human merge decision is still required."
      width="1830"
      height="624"
      class="w-full rounded-xl border border-default"
    >
    <figcaption class="text-[40px] text-highlighted">
      Repair replaced internal details with a retry message.
      <span class="block text-[29px] text-toned">Nuxt SEO #655 · Fresh Review checked the repaired commit.</span>
    </figcaption>
  </figure>
</template>
