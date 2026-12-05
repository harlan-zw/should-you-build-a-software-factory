<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Issue triage as a binary decision tree (issue-classification.ts in harlan-agent-kit).
 * 1. Untrusted author -> Decision: Wait for me.
 * 2. Trusted & clear from issue text (>= 90% sure) -> Decision: Label directly.
 * 3. Trusted & needs repo context -> Agent reads the code -> Decision: Label + plan.
 */
const labels = [
  { name: 'harlan-agent-ready-to-implement', color: '#0e8a16' },
  { name: 'harlan-agent-wait-to-implement', color: '#6e7781' },
  { name: 'harlan-agent-ready-to-spec', color: '#8250df' },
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
      <DeckShot
        src="/sources/sydney/issue-triage-comment.png"
        alt="Harlan Agent Kit triage comment on skilld.dev issue 764: Ready to implement, difficulty 2 out of 5, impact 3 out of 5. Search hydration repeats the resolved-Skill count for every candidate from the same Repository. A folded plan for the implementing agent follows."
        :width="1464"
        :height="476"
        url="github.com/skilld-dev/skilld.dev/issues/764"
        class="shot deck-rise"
      />
      <ul class="labels deck-rise" :style="{ '--i': 1 }" aria-label="Possible triage labels">
        <li v-for="item in labels" :key="item.name">
          <GitHubLabel :name="item.name" :color="item.color" />
        </li>
      </ul>
    </div>

    <div
      class="tree deck-rise"
      :style="{ '--i': 2 }"
      role="group"
      aria-label="Issue triage decision tree. Trusted author? If no, Decision: Wait for me. If yes, Clear from issue? If yes, Decision: Label directly. If no, Agent reads the code, then Decision: Label + plan."
    >
      <div class="node question">
        <UIcon name="i-lucide-git-branch" class="q-ico" aria-hidden="true" />
        Trusted author?
      </div>

      <div class="fork">
        <div class="branch branch-top">
          <span class="edge-label" data-owner="human">No</span>
          <span class="wire" aria-hidden="true" />
          <div class="node decision deck-panel" data-owner="human">
            <span class="dec-k">Decision:</span>
            <span>Wait for me</span>
          </div>
        </div>

        <div class="branch branch-bottom">
          <span class="edge-label">Yes</span>
          <span class="wire" aria-hidden="true" />
          <div class="node question">
            <UIcon name="i-lucide-git-branch" class="q-ico" aria-hidden="true" />
            Clear from issue?
          </div>

          <div class="fork">
            <div class="branch branch-top">
              <span class="edge-label">Yes</span>
              <span class="wire" aria-hidden="true" />
              <div class="node decision deck-panel">
                <span class="dec-k">Decision:</span>
                <span>Label directly</span>
              </div>
            </div>

            <div class="branch branch-bottom">
              <span class="edge-label" data-owner="factory">No</span>
              <span class="wire" aria-hidden="true" />
              <div class="node action deck-panel" data-owner="factory">
                <img src="/sources/sydney/harlan-github-agent.png" alt="" width="34" height="34" class="step-mark">
                <span>Agent reads code</span>
              </div>
              <span class="flex" aria-hidden="true">
                <DeckFlowLink class="short-link" />
              </span>
              <div class="node decision deck-panel" data-owner="factory">
                <span class="dec-k">Decision:</span>
                <span>Label + plan</span>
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

.shot {
  width: 840px;
  justify-self: center;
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
