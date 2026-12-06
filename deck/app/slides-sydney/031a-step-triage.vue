<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/**
 * Simplified issue triage: one real GitHub triage comment above three clean routing lanes
 * in DESIGN.md grammar (zero tangled nested tree boxes).
 */
interface TriageLane {
  label: string
  color: string
  rule: string
  action: string
  owner: Owner
}

const lanes: TriageLane[] = [
  {
    label: 'harlan-agent-ready-to-implement',
    color: '#0e8a16',
    rule: 'Reads code · E ≥ 4',
    action: 'Factory implements',
    owner: 'factory',
  },
  {
    label: 'harlan-agent-ready-to-spec',
    color: '#8250df',
    rule: 'Reads code · E ≤ 3',
    action: 'Human scopes',
    owner: 'human',
  },
  {
    label: 'harlan-agent-needs-info',
    color: '#fbca04',
    rule: '0 reads · missing repro / wait',
    action: 'Stop & ask',
    owner: 'neutral',
  },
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

  <div class="triage">
    <figure class="gh-triage deck-rise" aria-label="Harlan Agent triage comment on skilld.dev issue 764: Ready, W3 C94 E4, concise summary and folded implementation plan.">
      <p class="gh-url">
        github.com/skilld-dev/skilld.dev/issues/764
      </p>
      <div class="gh-wrap">
        <img src="/sources/sydney/harlan-github-agent.png" alt="" width="48" height="48" class="gh-avatar">
        <div class="gh-card">
          <header class="gh-head">
            <strong>harlan-github-agent</strong>
            <span class="gh-pill">Bot</span>
            <span class="gh-muted">triaged 2m ago</span>
          </header>
          <div class="gh-body">
            <div class="gh-verdict">
              <span class="v-dot" aria-hidden="true" />
              <strong class="v-text">Ready</strong>
              <GitHubLabel name="harlan-agent-ready-to-implement" color="#0e8a16" :size="18" />
            </div>
            <p class="gh-note">
              Search hydration repeats resolved-Skill count per candidate.
            </p>
            <p class="gh-fold">
              ▸ Implementation plan (3 files)
            </p>
          </div>
        </div>
      </div>
    </figure>

    <ol class="lanes deck-rise" :style="{ '--i': 0.5 }" aria-label="Three issue triage outcomes: ready-to-implement goes to factory, ready-to-spec goes to human, needs-info stops with zero repo reads">
      <li v-for="lane in lanes" :key="lane.label" class="lane">
        <GitHubLabel :name="lane.label" :color="lane.color" :size="20" />
        <code class="lane-rule">{{ lane.rule }}</code>
        <DeckChip :owner="lane.owner" mono size="meta">
          {{ lane.action }}
        </DeckChip>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.triage {
  display: grid;
  gap: var(--deck-s-7);
  width: 100%;
  margin-top: var(--deck-s-5);
}

.gh-triage {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid #30363d;
  border-radius: 14px;
  background: #0d1117;
  color: #f0f6fc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
}

.gh-url {
  padding: 10px 20px;
  border-bottom: 1px solid #30363d;
  background: #090c11;
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 18px;
}

.gh-wrap {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 16px;
  padding: 20px 24px;
}

.gh-avatar {
  width: 48px;
  height: 48px;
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
  padding: 10px 18px;
  border-bottom: 1px solid #30363d;
  background: #161b22;
  font-size: 19px;
}

.gh-pill {
  padding: 1px 8px;
  border: 1px solid #30363d;
  border-radius: 999px;
  color: #8b949e;
  font-size: 14px;
}

.gh-muted {
  color: #8b949e;
}

.gh-body {
  display: grid;
  gap: 12px;
  padding: 16px 18px;
}

.gh-verdict {
  display: flex;
  align-items: center;
  gap: 12px;
}

.v-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--deck-pass);
}

.v-text {
  color: var(--deck-pass);
  font-size: 24px;
}

.gh-note {
  color: #e6edf3;
  font-size: 21px;
  line-height: 1.35;
}

.gh-fold {
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 17px;
}

/* Open hairline lanes */
.lanes {
  display: grid;
  border-top: 1px solid var(--ui-border-accented);
}

.lane {
  display: grid;
  grid-template-columns: 440px minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-6);
  padding: var(--deck-s-4) 0;
  border-bottom: 1px solid var(--ui-border);
}

.lane-rule {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}
</style>
