<script setup lang="ts">
import { defineSlide } from '#imports'

const order = [
  { title: 'Land #728', detail: 'The sitemap change goes first' },
  { title: 'Rebase #733', detail: 'The warning change on top' },
  { title: 'Check the combined change', detail: 'Repair changes it? Fresh Review' },
]

defineSlide({
  title: 'Run the checks on the combined change',
  chapter: 'How it works',
  loop: 'review',
  notes: `9:05 → 10:05

Trace the two PRs into the same file. Read the rebase comment.

Say
A worktree gives each task its own checkout. These two Nuxt SEO PRs still edited the same block. One changed how we handle a sitemap failure. The other changed the warning.

Land the sitemap change first. Rebase the logging change on top. Run the checks on the version that will merge. If Repair changes that version, ask for a fresh Review.

The factory can also find its own work on a schedule.

Sources
Nuxt SEO #728 and #733. Saved diffs and EVIDENCE.md E20. The conflict appeared in the rebase and merge preview.`,
})
</script>

<template>
  <DeckHeading size="md">
    Run the checks on the combined change
  </DeckHeading>
  <figure class="m-0 grid gap-12">
    <div class="collision" aria-label="Two Nuxt SEO pull requests edited the same block in crawl-slice.ts">
      <div class="change deck-panel deck-rise">
        <UIcon name="i-lucide-git-pull-request" class="change-icon" aria-hidden="true" />
        <strong>PR #728</strong>
        <span class="deck-label">Handle a sitemap refusal</span>
      </div>
      <DeckFlowLink class="deck-fade" :style="{ '--i': 1 }" />
      <div class="file deck-panel deck-rise" :style="{ '--i': 1 }">
        <span class="file-clash" aria-hidden="true"><UIcon name="i-lucide-git-merge-conflict" /></span>
        <code>crawl-slice.ts</code>
        <span class="deck-label">Both edit the sitemap failure block</span>
      </div>
      <DeckFlowLink direction="left" class="deck-fade" :style="{ '--i': 1 }" />
      <div class="change deck-panel deck-rise" :style="{ '--i': 2 }">
        <UIcon name="i-lucide-git-pull-request" class="change-icon" aria-hidden="true" />
        <strong>PR #733</strong>
        <span class="deck-label">Split the crawl warning</span>
      </div>
    </div>
    <div class="resolution deck-rise" :style="{ '--i': 3 }">
      <blockquote class="quote">
        “Land #728 first, then rebase this one.”
        <span class="deck-source mt-3 block">Comment on Nuxt SEO #733</span>
      </blockquote>
      <ol class="order">
        <li v-for="(step, index) in order" :key="step.title">
          <b aria-hidden="true">{{ index + 1 }}</b>
          <span>
            <strong>{{ step.title }}</strong>
            <span class="deck-source block">{{ step.detail }}</span>
          </span>
        </li>
      </ol>
    </div>
  </figure>
</template>

<style scoped>
.collision {
  display: grid;
  grid-template-columns: 1fr auto 1.15fr auto 1fr;
  align-items: center;
  gap: 20px;
}

.change,
.file {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 36px 28px;
  text-align: center;
}

.change-icon {
  width: 52px;
  height: 52px;
  color: var(--deck-factory);
}

.change strong {
  color: var(--ui-text-highlighted);
  font-size: 44px;
  line-height: 1.2;
}

.file {
  position: relative;
  border-color: color-mix(in oklab, var(--deck-fail) 55%, var(--ui-border));
  box-shadow: 0 0 0 8px color-mix(in oklab, var(--deck-fail) 10%, transparent);
}

.file code {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 44px;
}

.file-clash {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: color-mix(in oklab, var(--deck-fail) 18%, transparent);
  color: var(--deck-fail);
  font-size: 36px;
}

.resolution {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: center;
  gap: 64px;
}

.quote {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 52px;
  font-weight: 650;
  line-height: 1.15;
}

.order {
  display: grid;
  gap: 22px;
  padding-left: 56px;
  border-left: 1px solid var(--ui-border);
}

.order li {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  align-items: center;
  gap: 20px;
}

.order b {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: color-mix(in oklab, var(--deck-factory) 16%, transparent);
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 26px;
}

.order strong {
  color: var(--ui-text-highlighted);
  font-size: 34px;
}
</style>
