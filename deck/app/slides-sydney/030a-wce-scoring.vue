<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/**
 * Scoring issues & PRs (based on RICE): two issues + two PRs with their real canonical
 * GitHub labels from agent-label.ts, and the unmultiplied W · C · E bars + threshold
 * rules from presets/scoring.ts directly underneath.
 */
interface ScoredCard {
  kind: 'issue' | 'pr'
  ref: string
  title: string
  label: string
  color: string
  w: number
  c: number
  e: number
  focus: ('w' | 'c' | 'e')[]
  rule: string
  outcome: string
  owner: Owner
  reject?: boolean
}

const cards: ScoredCard[] = [
  {
    kind: 'issue',
    ref: 'skilld.dev #764',
    title: 'Fix duplicate hydration query',
    label: 'harlan-agent-ready-to-implement',
    color: '#0e8a16',
    w: 3,
    c: 94,
    e: 4,
    focus: ['c', 'e'],
    rule: 'C ≥ 80 · E ≥ 4',
    outcome: '→ factory implements',
    owner: 'factory',
  },
  {
    kind: 'issue',
    ref: 'unhead #1108',
    title: 'Rewrite SSR head streaming API',
    label: 'harlan-agent-ready-to-spec',
    color: '#8250df',
    w: 5,
    c: 90,
    e: 2,
    focus: ['w', 'e'],
    rule: 'W5 · E ≤ 3',
    outcome: '→ human scopes',
    owner: 'human',
  },
  {
    kind: 'pr',
    ref: 'unhead #1104',
    title: 'Avoid hydration mismatch on title',
    label: 'harlan-agent-ready',
    color: '#0e8a16',
    w: 4,
    c: 95,
    e: 5,
    focus: ['c', 'e'],
    rule: 'CI ✓ · C ≥ 90 · E ≥ 4',
    outcome: '→ ready to merge',
    owner: 'factory',
  },
  {
    kind: 'pr',
    ref: 'nuxt-seo #684',
    title: 'Add 410-line custom cache layer',
    label: 'harlan-agent-blocked',
    color: '#d73a4a',
    w: 0,
    c: 92,
    e: 2,
    focus: ['w'],
    rule: 'W = 0 · VISION.md',
    outcome: '→ skip repair · close',
    owner: 'neutral',
    reject: true,
  },
]

function barOwner(card: ScoredCard, axis: 'w' | 'c' | 'e'): Owner {
  if (!card.focus.includes(axis))
    return 'neutral'
  return card.owner
}

defineSlide({
  title: 'Scoring issues / PRs',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="neutral" mono size="meta">
    based on RICE
  </DeckChip>

  <DeckHeading size="md">
    Scoring issues / PRs
  </DeckHeading>

  <p class="key-bar deck-fade">
    <span><b>W</b> Worth 0–5</span>
    <span class="sep" aria-hidden="true">·</span>
    <span><b>C</b> Confidence 0–100</span>
    <span class="sep" aria-hidden="true">·</span>
    <span><b>E</b> Ease 0–5</span>
  </p>

  <ol class="cards" aria-label="Four GitHub issue and PR cards with canonical harlan-agent labels and the W, C, E scoring math underneath: issue skilld.dev #764 harlan-agent-ready-to-implement (W3 C94 E4), issue unhead #1108 harlan-agent-ready-to-spec (W5 C90 E2), PR unhead #1104 harlan-agent-ready (W4 C95 E5), and PR nuxt-seo #684 harlan-agent-blocked (W0 C92 E2)">
    <li
      v-for="(card, index) in cards"
      :key="card.ref"
      class="col deck-rise"
      :style="{ '--i': index * 0.14 }"
    >
      <!-- GitHub Issue / PR card -->
      <article class="gh-card">
        <header class="gh-meta">
          <UIcon
            :name="card.kind === 'pr' ? 'i-lucide-git-pull-request' : 'i-lucide-circle-dot'"
            class="gh-ico"
            aria-hidden="true"
          />
          <span class="gh-ref">{{ card.ref }}</span>
          <span class="gh-kind">{{ card.kind === 'pr' ? 'PR' : 'Issue' }}</span>
        </header>
        <strong class="gh-title">{{ card.title }}</strong>
        <div class="gh-label-row">
          <GitHubLabel :name="card.label" :color="card.color" :size="17" />
        </div>
      </article>

      <span class="stem" aria-hidden="true" />

      <!-- W · C · E math underneath -->
      <div class="math">
        <div class="m-row" :data-dim="!card.focus.includes('w') || undefined">
          <code class="m-code" :data-fail="card.reject || undefined">W{{ card.w }}</code>
          <DeckCellBar :value="card.w" :max="5" :cells="5" :owner="barOwner(card, 'w')" :label="`Worth ${card.w} of 5`" />
        </div>
        <div class="m-row" :data-dim="!card.focus.includes('c') || undefined">
          <code class="m-code">C{{ card.c }}</code>
          <DeckCellBar :value="card.c" :max="100" :cells="5" :owner="barOwner(card, 'c')" :label="`Confidence ${card.c} of 100`" />
        </div>
        <div class="m-row" :data-dim="!card.focus.includes('e') || undefined">
          <code class="m-code">E{{ card.e }}</code>
          <DeckCellBar :value="card.e" :max="5" :cells="5" :owner="barOwner(card, 'e')" :label="`Ease ${card.e} of 5`" />
        </div>

        <footer class="rule-foot" :data-owner="card.owner" :data-reject="card.reject || undefined">
          <code class="rule">{{ card.rule }}</code>
          <span class="outcome">{{ card.outcome }}</span>
        </footer>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.key-bar {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  margin: 0 0 var(--deck-s-6);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.key-bar b {
  margin-right: var(--deck-s-1);
  color: var(--ui-text-highlighted);
  font-weight: 700;
}

.sep {
  color: var(--ui-text-dimmed);
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-5);
  width: 100%;
}

.col {
  display: grid;
  grid-template-rows: auto auto 1fr;
}

/* Real dark-mode GitHub issue / PR card */
.gh-card {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--deck-s-3);
  min-height: 206px;
  padding: var(--deck-s-5);
  border: 1px solid #30363d;
  border-radius: 12px;
  background: #0d1117;
  color: #f0f6fc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
}

.gh-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.gh-ico {
  flex: none;
  width: 20px;
  height: 20px;
  color: #3fb950;
}

.gh-ref {
  white-space: nowrap;
}

.gh-kind {
  margin-left: auto;
  color: #6e7681;
  font-size: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.gh-title {
  color: #f0f6fc;
  font-size: 25px;
  font-weight: 600;
  line-height: 1.25;
}

.gh-label-row {
  display: flex;
  align-items: center;
  padding-top: var(--deck-s-1);
}

/* Hairline connector from GitHub card to scoring math */
.stem {
  justify-self: center;
  width: 1px;
  height: 28px;
  background: var(--ui-border-accented);
}

/* Open-canvas W · C · E math block */
.math {
  display: grid;
  gap: var(--deck-s-4);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border-accented);
}

.m-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-3);
  --cell-h: 22px;
  --cell-gap: 5px;
}

.m-row[data-dim] {
  opacity: 0.42;
}

.m-code {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.m-code[data-fail] {
  color: var(--deck-fail);
}

.rule-foot {
  display: grid;
  gap: var(--deck-s-1);
  margin-top: var(--deck-s-1);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.rule {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 700;
  white-space: nowrap;
}

.rule-foot[data-owner='factory'] .rule {
  color: var(--deck-factory);
}

.rule-foot[data-owner='human'] .rule {
  color: var(--deck-human);
}

.rule-foot[data-reject] .rule {
  color: var(--deck-fail);
}

.outcome {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}
</style>
