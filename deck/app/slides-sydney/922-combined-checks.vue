<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { defineSlide } from '#imports'

// Order is the point, so each step carries its number. Landing is a merge call, so it is mine.
const order: DeckStep[] = [
  { n: 1, owner: 'human', title: 'Land #728', detail: 'The sitemap change goes first' },
  { n: 2, owner: 'factory', title: 'Rebase #733', detail: 'The warning change on top' },
  { n: 3, owner: 'factory', title: 'Check the combined change', detail: 'Repair changes it? Fresh Review' },
]

defineSlide({
  title: 'Run the checks on the combined change',
  chapter: 'Spare',
  loop: 'review',
  notes: `Spare. Cut from the main run on 1 December 2026 after the flow review. Kept for its visual.

Trace the two PRs into the same file. Read the rebase comment.

Say
A worktree gives each task its own checkout. These two Nuxt SEO PRs still edited the same block. One changed how we handle a sitemap failure. The other changed the warning.

Land the sitemap change first. Rebase the logging change on top. Run the checks on the version that will merge. If Repair changes that version, ask for a fresh Review.

That all works. Here's what it cost me.

Sources
Nuxt SEO #728 and #733. Saved diffs and EVIDENCE.md E20. The conflict appeared in the rebase and merge preview.`,
})
</script>

<template>
  <DeckHeading size="md">
    Run the checks on the combined change
  </DeckHeading>
  <figure class="m-0 grid gap-[var(--deck-s-8)]">
    <div class="collision" aria-label="Two Nuxt SEO pull requests edited the same block in crawl-slice.ts">
      <div class="change deck-panel deck-rise">
        <DeckOwnerMark owner="factory" :size="32" />
        <strong>PR #728</strong>
        <span class="deck-label">Handle a sitemap refusal</span>
      </div>
      <DeckFlowLink class="deck-fade" :style="{ '--i': 1 }" />
      <div class="file deck-panel deck-rise" :style="{ '--i': 1 }">
        <span class="clash" aria-hidden="true" />
        <code>crawl-slice.ts</code>
        <span class="deck-label">Both edit the sitemap failure block</span>
      </div>
      <DeckFlowLink direction="left" class="deck-fade" :style="{ '--i': 1 }" />
      <div class="change deck-panel deck-rise" :style="{ '--i': 2 }">
        <DeckOwnerMark owner="factory" :size="32" />
        <strong>PR #733</strong>
        <span class="deck-label">Split the crawl warning</span>
      </div>
    </div>
    <div class="resolution deck-rise" :style="{ '--i': 3 }">
      <figure class="deck-quote">
        <blockquote>
          “Land #728 first, then rebase this one.”
        </blockquote>
        <figcaption class="deck-eyebrow">
          Comment on Nuxt SEO #733
        </figcaption>
      </figure>
      <DeckSteps :steps="order" class="order" />
    </div>
  </figure>
</template>

<style scoped>
.collision {
  display: grid;
  grid-template-columns: 1fr auto 1.15fr auto 1fr;
  align-items: stretch;
  gap: var(--deck-s-4);
}

.change,
.file {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--deck-s-2);
  padding: var(--deck-s-5);
}

.change strong {
  margin-top: var(--deck-s-2);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1.12;
}

/* The clash is a failed merge preview: a thin red edge and one flat red cell, no glow. */
.file {
  border-color: color-mix(in oklab, var(--deck-fail) 60%, var(--ui-border));
}

.clash {
  width: 32px;
  height: 32px;
  background: var(--deck-fail);
}

.file code {
  margin-top: var(--deck-s-2);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-lead);
  line-height: 1.12;
}

.resolution {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: center;
  gap: var(--deck-s-8);
}

.order {
  gap: var(--deck-s-5);
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}
</style>
