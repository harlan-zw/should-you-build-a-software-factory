<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()
const showCloseRec = computed(() => click.value >= 1)

const readySteps: DeckStep[] = [
  { n: 1, title: 'Verdict + W · C · E', owner: 'neutral' },
  { n: 2, title: 'What can wait', owner: 'neutral' },
  { n: 3, title: 'I merge', owner: 'human' },
]

const closeSteps: DeckStep[] = [
  { n: 1, title: 'Dismissal recommended', owner: 'neutral' },
  { n: 2, title: 'Repair skipped', owner: 'factory' },
  { n: 3, title: 'I close', owner: 'human' },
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
    {{ showCloseRec ? 'And when it\'s not worth merging' : 'What I see before I merge' }}
  </DeckHeading>

  <div class="shot-block grid gap-[var(--deck-s-6)]">
    <!-- Click 0: Fast · V80 (unmultiplied W · C · E) -->
    <template v-if="!showCloseRec">
      <figure class="gh ready-gh deck-rise" aria-label="Harlan Agent review comment on unjs/unhead pull request 1104: Fast V80, W4 C96 E5, zero blocking findings, two non-blocking follow-ups, ready to merge.">
        <p class="gh-url">
          github.com/unjs/unhead/pull/1104
        </p>
        <div class="gh-wrap">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="56" height="56" class="gh-avatar">
          <div class="gh-card">
            <header class="gh-head">
              <div class="gh-author">
                <strong>harlan-github-agent</strong>
                <span class="gh-pill">Bot</span>
                <span class="gh-muted">commented 3 minutes ago</span>
              </div>
              <span class="gh-pill">Contributor</span>
            </header>

            <div class="gh-body">
              <div class="gh-row callout-row">
                <div class="gh-callout">
                  <span class="status-dot pass" aria-hidden="true" />
                  <strong class="status-text pass">Fast</strong>
                  <span class="gh-muted">·</span>
                  <span class="score-pill">W4</span>
                  <span class="score-pill">C96</span>
                  <span class="score-pill">E5</span>
                  <span class="gh-muted">· Contained · d424b95</span>
                </div>
                <span class="inline-mark" aria-hidden="true">1</span>
              </div>

              <div class="gh-row callout-row">
                <div class="gh-callout reason">
                  <p class="reason-text">
                    0 blocking findings · CI &amp; targeted tests green · 2 non-blocking follow-ups folded below.
                  </p>
                </div>
                <span class="inline-mark" aria-hidden="true">2</span>
              </div>

              <div class="gh-row callout-row footer-row">
                <p class="gh-foot">
                  Automated review via <code>pulld</code>; <strong class="close-call">a person decides to merge</strong> · <code>@harlan-agent rerun</code>
                </p>
                <span class="inline-mark human" aria-hidden="true">3</span>
              </div>
            </div>
          </div>
        </div>
      </figure>
      <DeckSteps :steps="readySteps" direction="row" />
    </template>

    <!-- Click 1: Inverse case — Dismissal recommended (Reject · V0) -->
    <template v-else>
      <figure class="gh deck-rise" aria-label="Dismissal recommended comment from Harlan Agent: Reject V0, W0 C92 E2, misaligned with VISION.md. Adds 410 lines of custom caching already handled by Nitro; repair skipped; a person decides to close.">
        <p class="gh-url">
          github.com/harlan-zw/nuxt-seo/pull/684
        </p>
        <div class="gh-wrap">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="56" height="56" class="gh-avatar">
          <div class="gh-card">
            <header class="gh-head">
              <div class="gh-author">
                <strong>harlan-github-agent</strong>
                <span class="gh-pill">Bot</span>
                <span class="gh-muted">commented 8 minutes ago</span>
              </div>
              <span class="gh-pill">Contributor</span>
            </header>

            <div class="gh-body">
              <div class="gh-row callout-row">
                <div class="gh-callout">
                  <span class="status-dot close" aria-hidden="true" />
                  <strong class="status-text">Dismissal recommended</strong>
                  <span class="gh-muted">·</span>
                  <span class="score-pill">W0</span>
                  <span class="score-pill">C92</span>
                  <span class="score-pill">E2</span>
                </div>
                <span class="inline-mark" aria-hidden="true">1</span>
              </div>

              <div class="gh-row callout-row">
                <div class="gh-callout reason">
                  <p class="reason-text">
                    Misaligned (<code>VISION.md</code>): adds 410 lines of custom caching already handled by Nitro.
                  </p>
                  <p class="stop-line">
                    <span class="stop-dot" aria-hidden="true" />
                    <strong>skipRepair: true</strong>
                    <span class="gh-muted">· fixing nits won't make this worth shipping</span>
                  </p>
                </div>
                <span class="inline-mark factory" aria-hidden="true">2</span>
              </div>

              <div class="gh-row callout-row footer-row">
                <p class="gh-foot">
                  Automated review via <code>pulld</code>; <strong class="close-call">a person decides to close</strong> · <code>@harlan-agent rerun</code>
                </p>
                <span class="inline-mark human" aria-hidden="true">3</span>
              </div>
            </div>
          </div>
        </div>
      </figure>
      <DeckSteps :steps="closeSteps" direction="row" />
    </template>
  </div>
</template>

<style scoped>
.shot-block {
  margin-top: var(--deck-s-7);
}

.gh {
  --gh-bg: #0d1117;
  --gh-head: #161b22;
  --gh-border: #30363d;
  --gh-fg: #f0f6fc;
  --gh-muted: #8b949e;

  overflow: hidden;
  margin: 0;
  border: 1px solid color-mix(in oklab, var(--deck-fail) 45%, var(--gh-border));
  border-radius: 16px;
  background: var(--gh-bg);
  color: var(--gh-fg);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
  box-shadow: 0 28px 56px -32px rgb(0 0 0 / 0.65);
}

.gh.ready-gh {
  border-color: color-mix(in oklab, var(--deck-pass) 45%, var(--gh-border));
}

.gh-url {
  padding: 12px 24px;
  border-bottom: 1px solid var(--gh-border);
  background: #090c11;
  color: var(--gh-muted);
  font-family: var(--font-mono);
  font-size: 20px;
}

.gh-wrap {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  gap: 20px;
  padding: 24px 28px 28px;
}

.gh-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--gh-border);
}

.gh-card {
  overflow: hidden;
  border: 1px solid var(--gh-border);
  border-radius: 10px;
  background: var(--gh-bg);
}

.gh-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  border-bottom: 1px solid var(--gh-border);
  background: var(--gh-head);
  font-size: 21px;
}

.gh-author {
  display: flex;
  align-items: center;
  gap: 10px;
}

.gh-muted {
  color: var(--gh-muted);
}

.gh-pill {
  padding: 2px 10px;
  border: 1px solid var(--gh-border);
  border-radius: 999px;
  color: var(--gh-muted);
  font-size: 16px;
  font-weight: 500;
}

.gh-body {
  display: grid;
  gap: 16px;
  padding: 22px 24px;
}

.callout-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  padding: 12px 18px;
  border: 2px solid color-mix(in oklab, var(--ui-text-highlighted) 75%, transparent);
}

.gh-callout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 26px;
}

.gh-callout.reason {
  display: grid;
  gap: 10px;
}

.status-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
}

.status-dot.pass {
  background: var(--deck-pass);
}

.status-dot.close {
  background: var(--deck-fail);
}

.status-text {
  color: var(--deck-fail);
  font-size: 28px;
}

.status-text.pass {
  color: var(--deck-pass);
}

.score-pill {
  padding: 2px 10px;
  border-radius: 6px;
  background: #21262d;
  color: var(--gh-fg);
  font-family: var(--font-mono);
  font-size: 20px;
}

.reason-text {
  color: var(--gh-fg);
  font-size: 23px;
  line-height: 1.38;
}

.reason-text code {
  padding: 1px 7px;
  border-radius: 6px;
  background: #21262d;
  font-family: var(--font-mono);
  font-size: 20px;
}

.stop-line {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--deck-factory);
  font-size: 21px;
}

.stop-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--deck-factory);
}

.footer-row {
  border-color: var(--deck-human);
}

.gh-foot {
  color: var(--gh-muted);
  font-size: 20px;
}

.close-call {
  color: var(--deck-human);
}

.gh-foot code {
  padding: 2px 8px;
  border-radius: 6px;
  background: #21262d;
  color: var(--gh-fg);
  font-family: var(--font-mono);
  font-size: 18px;
}

.inline-mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  background: var(--ui-text-highlighted);
  color: var(--ui-bg);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 600;
}

.inline-mark.factory {
  background: var(--deck-factory);
}

.inline-mark.human {
  background: var(--deck-human);
}
</style>
