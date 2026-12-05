<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Four real merged test-purge pull requests across my sites (verified from git history):
 * nuxtseo.com#1456 (a52205ae3a), skilld.dev#511 (6bd14f72de),
 * gscdump.com#1541 (83c05ffe74), nuxtseo.com#2385 (9836d95a65).
 */
interface PurgePr {
  repo: string
  number: number
  title: string
  date: string
  filesDeleted: number
  additions: number
  deletions: number
}

const prs: PurgePr[] = [
  {
    repo: 'harlan-zw/nuxtseo.com',
    number: 1456,
    title: 'chore(tests): retain critical workflows and prune the suite',
    date: '5 Oct 2026',
    filesDeleted: 478,
    additions: 7,
    deletions: 110_974,
  },
  {
    repo: 'skilld-dev/skilld.dev',
    number: 511,
    title: 'test: run most tests without Nuxt and drop low-value ones',
    date: '7 Oct 2026',
    filesDeleted: 66,
    additions: 94,
    deletions: 2_368,
  },
  {
    repo: 'harlan-zw/gscdump.com',
    number: 1541,
    title: 'ci(test): move main tests nightly and purge bloated mock suites',
    date: '27 Nov 2026',
    filesDeleted: 525,
    additions: 21,
    deletions: 93_128,
  },
  {
    repo: 'harlan-zw/nuxtseo.com',
    number: 2385,
    title: 'ci: move tests nightly, purge slow nitro mocks, and cache layers',
    date: '27 Nov 2026',
    filesDeleted: 214,
    additions: 716,
    deletions: 52_305,
  },
]

const totalFiles = prs.reduce((sum, pr) => sum + pr.filesDeleted, 0)
const totalAdditions = prs.reduce((sum, pr) => sum + pr.additions, 0)
const totalDeletions = prs.reduce((sum, pr) => sum + pr.deletions, 0)
const num = new Intl.NumberFormat('en-AU')

defineSlide({
  title: 'Tests getting in the way? Delete them.',
  chapter: 'What went wrong',
  loop: 'code',
})
</script>

<template>
  <DeckHeading size="md">
    Tests getting in the way? Delete them.
  </DeckHeading>
  <div class="purge">
    <figure class="gh deck-rise" aria-label="Four merged GitHub pull requests purging 1,283 test files and 258,775 lines across nuxtseo.com, skilld.dev, and gscdump.com">
      <header class="gh-bar">
        <div class="gh-bar-left">
          <UIcon name="i-lucide-git-merge" class="merged-ico" aria-hidden="true" />
          <strong>4 Merged</strong>
          <span class="bar-sep">·</span>
          <span class="muted">{{ num.format(totalFiles) }} test files deleted</span>
        </div>
        <div class="gh-bar-right">
          <span class="add">+{{ num.format(totalAdditions) }}</span>
          <span class="del">−{{ num.format(totalDeletions) }}</span>
          <span class="blocks" aria-hidden="true">
            <span v-for="i in 5" :key="i" class="block del-block" />
          </span>
        </div>
      </header>
      <ul class="gh-list">
        <li v-for="(pr, index) in prs" :key="`${pr.repo}#${pr.number}`" class="gh-item deck-rise" :style="{ '--i': index * 0.4 }">
          <UIcon name="i-lucide-git-merge" class="merged-ico row-ico" aria-hidden="true" />
          <div class="gh-main">
            <p class="gh-title-line">
              <span class="repo">{{ pr.repo }}</span>
              <strong class="pr-title">{{ pr.title }}</strong>
            </p>
            <p class="gh-meta">
              #{{ pr.number }} merged on {{ pr.date }} by harlan-zw · {{ num.format(pr.filesDeleted) }} test files deleted
            </p>
          </div>
          <div class="gh-diff">
            <span class="add">+{{ num.format(pr.additions) }}</span>
            <span class="del">−{{ num.format(pr.deletions) }}</span>
            <span class="blocks" aria-hidden="true">
              <span v-for="i in 5" :key="i" class="block del-block" />
            </span>
          </div>
        </li>
      </ul>
    </figure>
  </div>
</template>

<style scoped>
.purge {
  display: grid;
  margin-top: var(--deck-s-5);
}

/* GitHub dark-mode Pull Requests list, matching 031b-step-ci.vue. */
.gh {
  --gh-bg: #0d1117;
  --gh-head: #151b23;
  --gh-border: #3d444d;
  --gh-fg: #f0f6fc;
  --gh-muted: #9198a1;
  --gh-danger: #f85149;
  --gh-success: #3fb950;
  --gh-merged: #a371f7;

  overflow: hidden;
  margin: 0;
  border: 1px solid var(--gh-border);
  border-radius: 14px;
  background: var(--gh-bg);
  color: var(--gh-fg);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
  box-shadow: 0 28px 56px -32px rgb(0 0 0 / 0.65);
}

.gh-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px 28px;
  border-bottom: 1px solid var(--gh-border);
  background: var(--gh-head);
  font-size: 22px;
}

.gh-bar-left,
.gh-bar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bar-sep,
.muted {
  color: var(--gh-muted);
}

.merged-ico {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--gh-merged);
}

.gh-list {
  display: grid;
}

.gh-item {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  padding: 24px 28px;
}

.gh-item + .gh-item {
  border-top: 1px solid color-mix(in oklab, var(--gh-border) 75%, transparent);
}

.row-ico {
  align-self: start;
  margin-top: 4px;
}

.gh-main {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.gh-title-line {
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
  font-size: 24px;
  line-height: 1.3;
}

.repo {
  flex: none;
  color: var(--gh-muted);
  font-weight: 500;
}

.pr-title {
  overflow: hidden;
  color: var(--gh-fg);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gh-meta {
  color: var(--gh-muted);
  font-size: 19px;
  line-height: 1.3;
}

.gh-diff {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.add {
  color: var(--gh-success);
  font-family: var(--font-mono);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.del {
  color: var(--gh-danger);
  font-family: var(--font-mono);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.blocks {
  display: inline-flex;
  gap: 3px;
  margin-left: 4px;
}

.block {
  width: 11px;
  height: 11px;
  border-radius: 2px;
}

.del-block {
  background: var(--gh-danger);
}
</style>
