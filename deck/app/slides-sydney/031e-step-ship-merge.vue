<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

/**
 * Pixel-accurate GitHub Dark Default rendering of two verbatim `pulld` PR review comments:
 * - Click 0: harlan-zw/nuxtseo.com#2925 (Ready · 1 follow-up · V80)
 * - Click 1: harlan-zw/pulld#66 (Delicate · sensitive path · 1 follow-up · V80)
 */
const click = useDeckClickCount()
const showDelicate = computed(() => click.value >= 1)

const readySteps: DeckStep[] = [
  { n: 1, title: 'Ready', owner: 'neutral' },
  { n: 2, title: 'What can wait', owner: 'neutral' },
  { n: 3, title: 'I merge', owner: 'human' },
]

const delicateSteps: DeckStep[] = [
  { n: 1, title: 'Sensitive path', owner: 'neutral' },
  { n: 2, title: 'Auto-merge held', owner: 'factory' },
  { n: 3, title: 'I review & merge', owner: 'human' },
]

defineSlide({
  title: 'What I see before I merge',
  chapter: 'How',
  loop: 'review',
  clicks: 1,
})
</script>

<template>
  <WorkflowStep step="Ship" />
  <DeckHeading size="md">
    {{ showDelicate ? 'And when it holds for my eyes' : 'What I see before I merge' }}
  </DeckHeading>

  <div class="shot-block">
    <template v-if="!showDelicate">
      <figure class="gh-window deck-panel deck-rise" aria-label="GitHub pull request review comment from harlan-github-agent on harlan-zw/nuxtseo.com pull request 2925: Ready, 1 follow-up, V80, no blocking issues found in e90cf63, 1 non-blocking follow-up on [id].patch.ts:258 with Fix, File issue, and Dismiss checkboxes, Score breakdown, and pulld automated review footer.">
        <div class="shot-bar">
          <span class="shot-dot" aria-hidden="true" />
          <span>github.com/harlan-zw/nuxtseo.com/pull/2925</span>
        </div>

        <div class="gh-timeline">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="48" height="48" class="gh-avatar">
          <div class="gh-comment">
            <header class="gh-head">
              <div class="gh-head-left">
                <strong class="gh-author">harlan-github-agent</strong>
                <span class="gh-badge">bot</span>
                <span class="gh-time">commented <span class="gh-u">yesterday</span></span>
              </div>
              <div class="gh-head-right" aria-hidden="true">
                <span class="gh-badge">Contributor</span>
                <span class="gh-more">•••</span>
              </div>
            </header>

            <div class="gh-md">
              <p class="gh-status">
                <span class="gh-dot green" aria-hidden="true" />
                <strong>Ready</strong> · Confidence: <code>96%</code> · 1 follow-up · V80
              </p>

              <p>
                No blocking issues found in <a class="gh-link"><code>e90cf63</code></a>.
              </p>

              <div class="gh-details">
                <p class="gh-summary">
                  <span class="gh-tri" aria-hidden="true">▾</span>
                  <strong>1 follow-up</strong> · none block merge
                </p>
                <div class="gh-details-body">
                  <p class="gh-group">
                    <strong>In this change.</strong>
                  </p>
                  <ul class="gh-ul">
                    <li>
                      <code>medium · 65%</code> Unguarded eviction can fail the save after it commits · <a class="gh-link"><code>[id].patch.ts:258</code></a>
                      <ul class="gh-tasks" aria-hidden="true">
                        <li><span class="gh-box" />Fix</li>
                        <li><span class="gh-box" />File issue</li>
                        <li><span class="gh-box" />Dismiss</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>

              <p class="gh-summary collapsed">
                <span class="gh-tri" aria-hidden="true">▸</span>
                Score breakdown
              </p>

              <p class="gh-sub">
                pulld automated review · <code>claude</code> · <code>claude-opus-5-5</code> · <a class="gh-link">run logs</a> · <a class="gh-link">AI policy</a> · <code>@pulld review</code> · <code>@pulld repair</code> · a person merges
              </p>
            </div>
          </div>
        </div>
      </figure>
      <DeckSteps :steps="readySteps" direction="row" />
    </template>

    <template v-else>
      <figure class="gh-window deck-panel deck-rise" aria-label="GitHub pull request review comment from harlan-github-agent on harlan-zw/pulld pull request 66: Delicate, sensitive path, 1 follow-up, V80, no blocking issues found in e4a3a56, needs human review because package.json is a sensitive path for this repository, 1 follow-up, Score breakdown, and pulld automated review footer.">
        <div class="shot-bar">
          <span class="shot-dot" aria-hidden="true" />
          <span>github.com/harlan-zw/pulld/pull/66</span>
        </div>

        <div class="gh-timeline">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="48" height="48" class="gh-avatar">
          <div class="gh-comment">
            <header class="gh-head">
              <div class="gh-head-left">
                <strong class="gh-author">harlan-github-agent</strong>
                <span class="gh-badge">bot</span>
                <span class="gh-time">commented <span class="gh-u">yesterday</span></span>
              </div>
              <div class="gh-head-right" aria-hidden="true">
                <span class="gh-badge">Contributor</span>
                <span class="gh-more">•••</span>
              </div>
            </header>

            <div class="gh-md">
              <p class="gh-status">
                <span class="gh-dot white" aria-hidden="true" />
                <strong>Delicate</strong> · sensitive path · Confidence: <code>92%</code> · 1 follow-up · V80
              </p>

              <p>
                No blocking issues found in <a class="gh-link"><code>e4a3a56</code></a>.
              </p>

              <p>
                Needs human review: <code>package.json</code> is a sensitive path for this repository.
              </p>

              <div class="gh-details">
                <p class="gh-summary">
                  <span class="gh-tri" aria-hidden="true">▾</span>
                  <strong>1 follow-up</strong> · none block merge
                </p>
                <div class="gh-details-body">
                  <ul class="gh-ul">
                    <li>
                      <code>medium · 70%</code> Publisher rejects any comment that quotes a pulld-proposals example · <a class="gh-link"><code>publisher.ts:384</code></a>
                    </li>
                  </ul>
                </div>
              </div>

              <p class="gh-summary collapsed">
                <span class="gh-tri" aria-hidden="true">▸</span>
                Score breakdown
              </p>

              <p class="gh-sub">
                pulld automated review · <code>claude</code> · <code>claude-opus-5-5</code> · <a class="gh-link">run logs</a> · <a class="gh-link">AI policy</a> · <code>@pulld review</code> · <code>@pulld repair</code> · a person merges
              </p>
            </div>
          </div>
        </div>
      </figure>
      <DeckSteps :steps="delicateSteps" direction="row" />
    </template>
  </div>
</template>

<style scoped>
.shot-block {
  display: grid;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-4);
}

/* Matches DeckShot's browser window chrome + GitHub Dark Default (#0d1117) */
.gh-window {
  --gh-bg: #0d1117;
  --gh-head: #151b23;
  --gh-border: #3d444d;
  --gh-fg: #f0f6fc;
  --gh-muted: #9198a1;
  --gh-link: #4493f8;
  --gh-code-bg: rgb(101 108 118 / 0.2);

  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  overflow: hidden;
  background: var(--gh-bg);
  box-shadow: var(--elevation-overlay);
}

.shot-bar {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
  padding: var(--deck-s-2) var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  line-height: 1;
}

.shot-dot {
  flex: none;
  width: var(--deck-s-2);
  height: var(--deck-s-2);
  background: var(--ui-border-accented);
}

.gh-timeline {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 20px;
  padding: 26px 30px;
  background: var(--gh-bg);
  color: var(--gh-fg);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
}

.gh-avatar {
  width: 48px;
  height: 48px;
  border: 1px solid rgb(240 246 252 / 0.12);
  border-radius: 50%;
  object-fit: cover;
}

.gh-comment {
  position: relative;
  border: 1px solid var(--gh-border);
  border-radius: 6px;
  background: var(--gh-bg);
}

/* GitHub's timeline comment caret pointing to the author avatar. */
.gh-comment::before,
.gh-comment::after {
  position: absolute;
  top: 15px;
  right: 100%;
  width: 0;
  height: 0;
  border-style: solid;
  content: '';
  pointer-events: none;
}

.gh-comment::before {
  border-width: 8px 8px 8px 0;
  border-color: transparent var(--gh-border) transparent transparent;
}

.gh-comment::after {
  top: 16px;
  border-width: 7px 7px 7px 0;
  border-color: transparent var(--gh-head) transparent transparent;
}

.gh-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 20px;
  border-bottom: 1px solid var(--gh-border);
  border-radius: 6px 6px 0 0;
  background: var(--gh-head);
  font-size: 19px;
  line-height: 1.3;
}

.gh-head-left,
.gh-head-right {
  display: flex;
  align-items: center;
  gap: 9px;
}

.gh-author {
  color: var(--gh-fg);
  font-weight: 600;
}

.gh-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 9px;
  border: 1px solid var(--gh-border);
  border-radius: 999px;
  color: var(--gh-muted);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.35;
}

.gh-time {
  color: var(--gh-muted);
}

.gh-u {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.gh-more {
  color: var(--gh-muted);
  font-size: 15px;
  letter-spacing: 0.14em;
}

/* Authentic GitHub Markdown body */
.gh-md {
  display: grid;
  gap: 14px;
  padding: 20px 22px;
  font-size: 20px;
  line-height: 1.5;
}

.gh-status {
  display: flex;
  align-items: center;
  gap: 10px;
}

.gh-dot {
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
}

.gh-dot.green {
  background: radial-gradient(circle at 35% 32%, #7ce38b, #2da44e 68%, #1a7f37);
}

.gh-dot.white {
  background: radial-gradient(circle at 35% 32%, #ffffff, #d0d7de 70%, #8b949e);
}

.gh-md code {
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--gh-code-bg);
  color: inherit;
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.85em;
}

.gh-link {
  color: var(--gh-link);
  text-decoration: none;
}

.gh-link code {
  color: var(--gh-link);
}

.gh-details {
  display: grid;
  gap: 8px;
}

.gh-summary {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--gh-fg);
}

.gh-summary.collapsed {
  color: var(--gh-fg);
}

.gh-tri {
  color: var(--gh-muted);
  font-size: 16px;
}

.gh-details-body {
  display: grid;
  gap: 8px;
  padding-left: 18px;
}

.gh-group {
  color: var(--gh-fg);
}

.gh-ul {
  padding-left: 22px;
  list-style: disc;
}

.gh-ul > li {
  color: var(--gh-fg);
}

.gh-tasks {
  display: flex;
  gap: 24px;
  margin-top: 8px;
  padding-left: 0;
  list-style: none;
  color: var(--gh-fg);
  font-size: 19px;
}

.gh-tasks li {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.gh-box {
  display: inline-block;
  width: 17px;
  height: 17px;
  border: 1.5px solid var(--gh-border);
  border-radius: 4px;
  background: var(--gh-bg);
}

.gh-sub {
  color: var(--gh-muted);
  font-size: 16px;
  line-height: 1.45;
}

.gh-sub .gh-link {
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
