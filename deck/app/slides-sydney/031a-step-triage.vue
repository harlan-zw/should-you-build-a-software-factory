<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Two-stage issue triage (pulld@0.11.0):
 * - Stage 1 (zero repo reads): missing repro -> needs-info, duplicate -> duplicate, W0/misaligned -> reject.
 * - Stage 2 (reads code): balanced threshold E >= 3 -> ready (with drift guard -> draft PR), E <= 2 -> needs-spec.
 */
const labels = [
  { name: 'ready', color: '#0e8a16' },
  { name: 'needs-spec', color: '#8250df' },
  { name: 'needs-info', color: '#d97706' },
]

defineSlide({
  title: 'Is this issue ready?',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <WorkflowStep step="Triage" />
  <DeckHeading size="md">
    Is this issue ready?
  </DeckHeading>
  <div class="triage grid gap-[var(--deck-s-6)]">
    <div class="result">
      <figure class="gh-triage deck-rise" aria-label="harlan-github-agent[bot] triage comment on skilld.dev issue 764: Ready, worth 3/5, ease 4/5, concise summary, folded implementation plan, and Implement this plan checkbox.">
        <p class="gh-url">
          github.com/skilld-dev/skilld.dev/issues/764
        </p>
        <div class="gh-wrap">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="44" height="44" class="gh-avatar">
          <div class="gh-card">
            <header class="gh-head">
              <strong>harlan-github-agent[bot]</strong>
              <span class="gh-muted">triaged 2m ago</span>
            </header>
            <div class="gh-body">
              <div class="gh-verdict">
                <span class="v-dot" aria-hidden="true" />
                <strong class="v-text">Ready</strong>
                <span class="v-meta">· worth 3/5 · ease 4/5</span>
              </div>
              <p class="gh-note">
                Search hydration repeats resolved-Skill count per candidate.
              </p>
              <p class="gh-fold">
                ▸ Implementation plan
              </p>
              <p class="gh-check">
                <span class="gh-box" aria-hidden="true" />
                <span>Implement this plan</span>
              </p>
            </div>
          </div>
        </div>
      </figure>
      <ul class="labels deck-rise" :style="{ '--i': 1 }" aria-label="Three active pulld triage labels">
        <li v-for="item in labels" :key="item.name">
          <GitHubLabel :name="item.name" :color="item.color" />
        </li>
      </ul>
    </div>

    <div
      class="tree deck-rise"
      :style="{ '--i': 2 }"
      role="group"
      aria-label="Two-stage issue triage decision tree. Stage 1 reads issue text with zero repo reads to route needs-info, duplicate, or reject. Stage 2 reads code and scores W, C, E to route E 3 or above to ready (with drift guard to draft PR) and E 2 or below to needs-spec (human)."
    >
      <div class="node question">
        <UIcon name="i-lucide-git-branch" class="q-ico" aria-hidden="true" />
        Stage 1 · issue text
      </div>

      <div class="fork">
        <div class="branch branch-top">
          <span class="edge-label">0 reads</span>
          <span class="wire" aria-hidden="true" />
          <div class="node decision deck-panel">
            <span>needs-info · duplicate · reject</span>
          </div>
        </div>

        <div class="branch branch-bottom">
          <span class="edge-label" data-owner="factory">Reads code</span>
          <span class="wire" aria-hidden="true" />
          <div class="node question">
            <UIcon name="i-lucide-git-branch" class="q-ico" aria-hidden="true" />
            Stage 2 · W · C · E
          </div>

          <div class="fork">
            <div class="branch branch-top">
              <span class="edge-label" data-owner="factory">E ≥ 3</span>
              <span class="wire" aria-hidden="true" />
              <div class="node decision deck-panel" data-owner="factory">
                <span>ready</span>
                <span class="dec-k">· drift guard → draft PR</span>
              </div>
            </div>

            <div class="branch branch-bottom">
              <span class="edge-label" data-owner="human">E ≤ 2</span>
              <span class="wire" aria-hidden="true" />
              <div class="node decision deck-panel" data-owner="human">
                <span>needs-spec</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.result {
  display: grid;
  grid-template-columns: auto auto;
  justify-content: center;
  align-items: center;
  gap: var(--deck-s-7);
}

.labels {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-3);
}

.gh-triage {
  width: 840px;
  margin: 0;
  overflow: hidden;
  border: 1px solid #30363d;
  border-radius: 14px;
  background: #0d1117;
  color: #f0f6fc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
}

.gh-url {
  padding: 10px 18px;
  border-bottom: 1px solid #30363d;
  background: #090c11;
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 16px;
}

.gh-wrap {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 14px;
  padding: 18px 20px;
}

.gh-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #30363d;
}

.gh-card {
  overflow: hidden;
  border: 1px solid #30363d;
  border-radius: 10px;
  background: #0d1117;
}

.gh-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border-bottom: 1px solid #30363d;
  background: #161b22;
  font-size: 17px;
}

.gh-pill {
  padding: 1px 8px;
  border: 1px solid #30363d;
  border-radius: 999px;
  color: #8b949e;
  font-size: 13px;
}

.gh-muted {
  color: #8b949e;
}

.gh-body {
  display: grid;
  gap: 10px;
  padding: 14px 16px;
}

.gh-verdict {
  display: flex;
  align-items: center;
  gap: 10px;
}

.v-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--deck-pass);
}

.v-text {
  color: var(--deck-pass);
  font-size: 22px;
}

.v-meta {
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 17px;
  font-weight: 500;
}

.gh-note {
  color: #e6edf3;
  font-size: 19px;
  line-height: 1.35;
}

.gh-fold {
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 15px;
}

.gh-check {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #e6edf3;
  font-size: 17px;
}

.gh-box {
  width: 16px;
  height: 16px;
  border: 1.5px solid #8b949e;
  border-radius: 3px;
}

/* Left-to-right orthogonal decision tree. */
.tree {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: var(--deck-s-2);
}

.fork {
  --trunk: 28px;
  --arm: 24px;
  position: relative;
  display: grid;
  gap: var(--deck-s-4);
  padding-left: var(--trunk);
}

/* Horizontal stem leaving the parent question node to meet the vertical fork bar. */
.fork::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: var(--trunk);
  height: 2px;
  background: var(--ui-border-accented);
}

.branch {
  position: relative;
  display: flex;
  align-items: center;
  padding-left: var(--arm);
}

/* Orthogonal elbow connecting each child branch to the fork's vertical spine. */
.branch::before {
  content: '';
  position: absolute;
  left: 0;
  width: var(--arm);
  border-left: 2px solid var(--ui-border-accented);
}

.branch-top::before {
  top: 50%;
  bottom: calc(var(--deck-s-4) * -0.5 - 1px);
  border-top: 2px solid var(--ui-border-accented);
  border-top-left-radius: 8px;
}

.branch-bottom::before {
  top: calc(var(--deck-s-4) * -0.5 - 1px);
  bottom: 50%;
  border-bottom: 2px solid var(--ui-border-accented);
  border-bottom-left-radius: 8px;
}

.edge-label {
  flex: none;
  padding: 4px 12px;
  border: 1px solid var(--ui-border-accented);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.1;
}

.edge-label[data-owner] {
  border-color: color-mix(in oklab, var(--tone) 55%, var(--ui-border));
  color: var(--tone);
}

.wire {
  flex: none;
  width: 22px;
  height: 2px;
  background: var(--ui-border-accented);
}

.node {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  padding: 14px 22px;
  font-family: var(--font-display);
  font-size: 27px;
  font-weight: var(--wght-title);
  line-height: 1.15;
  white-space: nowrap;
}

.question {
  border: 1.5px dashed var(--ui-border-accented);
  border-radius: var(--deck-radius);
  background: color-mix(in oklab, var(--ui-bg-elevated) 55%, transparent);
  color: var(--ui-text-highlighted);
}

.q-ico {
  width: 24px;
  height: 24px;
  color: var(--ui-text-toned);
}

.decision,
.action {
  color: var(--ui-text-highlighted);
}

.decision[data-owner],
.action[data-owner] {
  border-color: var(--tone);
}

.decision[data-owner='human'] {
  color: var(--tone);
}

.dec-k {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 21px;
  font-weight: 500;
}

.decision[data-owner='human'] .dec-k {
  color: color-mix(in oklab, var(--tone) 75%, var(--ui-text-toned));
}

.step-mark {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.short-link {
  flex-basis: 44px;
  width: 44px;
  margin-inline: 10px;
}
</style>
