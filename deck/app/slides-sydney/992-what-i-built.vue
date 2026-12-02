<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Rules that lived in prose until they failed, and the code that replaced them, oldest first.
 * All in harlan-zw/harlan-agent-kit:
 * - #164, 3 September 2026: a retro of ten Baseline repairs found each one spending its first
 *   minutes finding the run and its log. The prompt now carries the failed step and the log tail
 *   (FAILED_JOB_LOG_TAIL_LINES = 80, github-agent-source.ts).
 * - #337, 22 September 2026: CI that failed after Review reached no agent; nuxt/scripts#926 sat
 *   BLOCKED with nothing queued. head-ci-finding.ts now files the failure itself.
 * - #400, 2 October 2026: agent reads spent my GitHub quota. agent-gh uses the machine account
 *   and refuses writes and credential fallback.
 * - #456, 7 October 2026: "Review's one-test policy depended on prompts, so native tools could
 *   repeat proof attempts." Review now gets three tools and one test run.
 */
const fixes = [
  { problem: 'Every CI repair began by hunting for the log', fix: 'Hand it the failed step and the last 80 lines', code: 'logTail: 80' },
  { problem: 'CI failed after review, and no agent saw it', fix: 'The factory files the failure itself', code: 'head-ci-finding.ts' },
  { problem: 'Agents used my GitHub quota', fix: 'Their own account, read-only', code: 'agent-gh' },
  { problem: '“Test once” was a prompt. Review kept retrying.', fix: 'Three tools, one test run', code: 'review_proof' },
]

defineSlide({
  title: 'What I had to build',
  chapter: 'Spare',
})
</script>

<template>
  <DeckHeading size="md">
    What I had to build
  </DeckHeading>
  <ol class="fixes">
    <li v-for="(item, index) in fixes" :key="item.code" class="row deck-rise" :style="{ '--i': index }">
      <p class="problem">
        {{ item.problem }}
      </p>
      <DeckFlowLink />
      <div class="fix deck-panel" data-owner="factory">
        <strong>{{ item.fix }}</strong>
        <code>{{ item.code }}</code>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.fixes {
  display: grid;
  gap: var(--deck-s-5);
  margin-top: var(--deck-s-6);
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1.1fr);
  align-items: center;
  gap: var(--deck-s-5);
}

.problem {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  font-weight: 560;
  line-height: 1.25;
}

.fix {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-4);
  padding: var(--deck-s-4) var(--deck-s-5);
}

.fix strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  line-height: 1.2;
}

.fix code {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 28px;
  white-space: nowrap;
}
</style>
