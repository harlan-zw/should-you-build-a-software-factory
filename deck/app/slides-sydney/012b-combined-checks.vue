<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Run the checks on the combined change',
  chapter: 'What broke and what I changed',
  loop: 'review',
  notes: `7:00 → 8:00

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
  <figure class="collision">
    <div class="collision-path" aria-label="Two Nuxt SEO pull requests edited the same block in crawl-slice.ts">
      <div class="change">
        <strong>PR #728</strong>
        <span>Handle a sitemap refusal</span>
      </div>
      <UIcon name="i-lucide-arrow-right" class="size-12 text-primary" aria-hidden="true" />
      <div class="file">
        <code>crawl-slice.ts</code>
        <span>Sitemap failure block</span>
      </div>
      <UIcon name="i-lucide-arrow-left" class="size-12 text-primary" aria-hidden="true" />
      <div class="change">
        <strong>PR #733</strong>
        <span>Split the crawl warning</span>
      </div>
    </div>
    <blockquote class="collision-quote">
      “Land #728 first, then rebase this one.”
    </blockquote>
    <figcaption class="mt-4 text-[26px] text-toned">
      Comment on Nuxt SEO #733
    </figcaption>
  </figure>
</template>

<style scoped>
.collision { margin: 0; text-align: center; }
.collision-path { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items: center; gap: 28px; }
.change, .file { display: grid; gap: 8px; padding: 25px; border: 1px solid var(--ui-border); border-radius: 12px; background: var(--ui-bg-elevated); }
.file { border-color: var(--ui-color-primary-400); }
.change strong, .file code { color: var(--ui-text-highlighted); font-size: 38px; line-height: 1.25; }
.change span, .file span { color: var(--ui-text-toned); font-size: 27px; }
.collision-quote { margin: 68px 0 0; font-size: 47px; font-weight: 650; }
</style>
