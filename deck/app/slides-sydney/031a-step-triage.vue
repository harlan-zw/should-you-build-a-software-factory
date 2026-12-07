<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/**
 * Two-tier issue triage:
 * - Authentic GitHub Dark Default comment verbatim from skilld-dev/skilld.dev#764.
 * - Decision model (0 reads) stops unclear issues as needs-info.
 * - Main model (reads code) routes clear fixes to Factory and design work to Human.
 */
interface TierGroup {
  name: 'Decision model' | 'Main model'
  meta: string
  owner: Owner
  routes: {
    label: string
    color: string
    action: string
    owner: Owner
  }[]
}

const tiers: TierGroup[] = [
  {
    name: 'Decision model',
    meta: '0 reads',
    owner: 'neutral',
    routes: [
      { label: 'harlan-agent-needs-info', color: '#fbca04', action: 'Stop & ask', owner: 'neutral' },
    ],
  },
  {
    name: 'Main model',
    meta: 'reads code',
    owner: 'factory',
    routes: [
      { label: 'harlan-agent-ready-to-implement', color: '#0e8a16', action: 'Factory implements', owner: 'factory' },
      { label: 'harlan-agent-ready-to-spec', color: '#8250df', action: 'Human scopes', owner: 'human' },
    ],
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
    <figure class="gh-window deck-panel deck-rise" aria-label="Verbatim GitHub issue triage comment from harlan-github-agent on skilld-dev/skilld.dev issue 764: Ready to implement, difficulty 2/5, impact 3/5, summary of search hydration query issue, folded Plan for the implementing agent, and Harlan Agent Kit footer.">
      <div class="shot-bar">
        <span class="shot-dot" aria-hidden="true" />
        <span>github.com/skilld-dev/skilld.dev/issues/764</span>
      </div>

      <div class="gh-timeline">
        <img src="/sources/sydney/harlan-github-agent.png" alt="" width="44" height="44" class="gh-avatar">
        <div class="gh-comment">
          <header class="gh-head">
            <div class="gh-head-left">
              <strong class="gh-author">harlan-github-agent</strong>
              <span class="gh-badge">bot</span>
              <span class="gh-time">commented <span class="gh-u">2 minutes ago</span></span>
            </div>
            <div class="gh-head-right" aria-hidden="true">
              <span class="gh-badge">Contributor</span>
              <span class="gh-more">•••</span>
            </div>
          </header>

          <div class="gh-md">
            <p class="gh-status">
              <span class="gh-dot green" aria-hidden="true" />
              <strong>Ready to implement</strong> · Confidence: <code>94%</code> · difficulty <code>2/5</code> · impact <code>3/5</code>
            </p>
            <p>
              Search hydration repeats the resolved-Skill count for every candidate from the same Repository.
            </p>
            <p class="gh-summary">
              <span class="gh-tri" aria-hidden="true">▸</span>
              Plan for the implementing agent
            </p>
            <p class="gh-sub">
              <a class="gh-link">Harlan Agent Kit</a> automated triage, not Harlan's commitment · <a class="gh-link">AI policy</a>
            </p>
          </div>
        </div>
      </div>
    </figure>

    <ol class="tiers deck-rise" :style="{ '--i': 0.5 }" aria-label="Two-tier model routing: decision model with zero reads stops unclear issues as needs-info; main model reads code to route ready-to-implement to factory or ready-to-spec to human">
      <li v-for="tier in tiers" :key="tier.name" class="tier-row">
        <div class="tier">
          <strong class="tier-name" :data-factory="tier.owner === 'factory' || undefined">{{ tier.name }}</strong>
          <code class="tier-meta">{{ tier.meta }}</code>
        </div>
        <ul class="routes">
          <li v-for="route in tier.routes" :key="route.label" class="route">
            <GitHubLabel :name="route.label" :color="route.color" :size="20" />
            <span class="route-arrow" aria-hidden="true">→</span>
            <DeckChip :owner="route.owner" mono size="meta">
              {{ route.action }}
            </DeckChip>
          </li>
        </ul>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.triage {
  display: grid;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-3);
}

/* Matches DeckShot's window bar + authentic GitHub Dark Default comment UI */
.gh-window {
  --gh-bg: #0d1117;
  --gh-head: #151b23;
  --gh-border: #3d444d;
  --gh-fg: #f0f6fc;
  --gh-muted: #9198a1;
  --gh-link: #4493f8;
  --gh-code-bg: rgb(101 108 118 / 0.2);

  width: 100%;
  max-width: 1180px;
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
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 18px;
  padding: 20px 26px;
  background: var(--gh-bg);
  color: var(--gh-fg);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
}

.gh-avatar {
  width: 44px;
  height: 44px;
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

.gh-comment::before,
.gh-comment::after {
  position: absolute;
  top: 13px;
  right: 100%;
  width: 0;
  height: 0;
  border-style: solid;
  content: '';
  pointer-events: none;
}

.gh-comment::before {
  border-width: 7px 7px 7px 0;
  border-color: transparent var(--gh-border) transparent transparent;
}

.gh-comment::after {
  top: 14px;
  border-width: 6px 6px 6px 0;
  border-color: transparent var(--gh-head) transparent transparent;
}

.gh-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 18px;
  border-bottom: 1px solid var(--gh-border);
  border-radius: 6px 6px 0 0;
  background: var(--gh-head);
  font-size: 18px;
  line-height: 1.3;
}

.gh-head-left,
.gh-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gh-author {
  color: var(--gh-fg);
  font-weight: 600;
}

.gh-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 8px;
  border: 1px solid var(--gh-border);
  border-radius: 999px;
  color: var(--gh-muted);
  font-size: 14px;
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
  font-size: 14px;
  letter-spacing: 0.14em;
}

.gh-md {
  display: grid;
  gap: 10px;
  padding: 16px 20px;
  font-size: 19px;
  line-height: 1.45;
}

.gh-status {
  display: flex;
  align-items: center;
  gap: 9px;
}

.gh-dot.green {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 32%, #7ce38b, #2da44e 68%, #1a7f37);
}

.gh-md code {
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--gh-code-bg);
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.85em;
}

.gh-summary {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--gh-fg);
}

.gh-tri {
  color: var(--gh-muted);
  font-size: 15px;
}

.gh-sub {
  color: var(--gh-muted);
  font-size: 15px;
}

.gh-link {
  color: var(--gh-link);
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Clean 2-tier routing strip aligned directly under the GitHub window */
.tiers {
  display: grid;
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  border-top: 1px solid var(--ui-border-accented);
}

.tier-row {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-6);
  padding: var(--deck-s-4) 0;
  border-bottom: 1px solid var(--ui-border);
}

.tier {
  display: grid;
  gap: 4px;
}

.tier-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.tier-name[data-factory] {
  color: var(--deck-factory);
}

.tier-meta {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 18px;
  line-height: 1.1;
}

.routes {
  display: grid;
  gap: 14px;
}

.route {
  display: grid;
  grid-template-columns: 430px 48px minmax(0, 1fr);
  align-items: center;
  justify-items: start;
  gap: var(--deck-s-4);
}

.route > :last-child {
  justify-self: end;
}

.route-arrow {
  justify-self: center;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 22px;
}
</style>
