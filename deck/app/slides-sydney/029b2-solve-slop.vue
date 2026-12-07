<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Prerequisite decision slide before the factory:
 * "Have you solved AI slop?" → YES (Continue →) vs NO (4 escalating guardrails
 * anchored by familiar logos + clear package scope foundation).
 */
interface ScopedRepo {
  name: string
  logo: string
}

interface PillarItem {
  label: string
  meta?: string
  pr?: boolean
  fail?: boolean
}

interface Pillar {
  level: 1 | 2 | 3 | 4
  title: string
  logos?: string[]
  brandIcon?: string
  owner: 'neutral' | 'factory'
  density?: 2 | 3
  items: PillarItem[]
}

const scopedRepos: ScopedRepo[] = [
  { name: 'mdream', logo: 'mdream.png' },
  { name: 'unhead', logo: 'unhead.svg' },
  { name: 'unlighthouse', logo: 'unlighthouse.png' },
  { name: 'gscdump', logo: 'gscdump.svg' },
  { name: 'ripide', logo: 'ripide.svg' },
]

const pillars: Pillar[] = [
  {
    level: 1,
    title: 'Skills · Evals',
    logos: ['claude.svg', 'codex.svg'],
    owner: 'neutral',
    items: [
      { label: 'PR skill', meta: '/pr', pr: true },
      { label: 'Code & UI rules' },
      { label: 'Regression evals' },
    ],
  },
  {
    level: 2,
    title: 'Lint · Hooks',
    brandIcon: 'i-logos-eslint',
    owner: 'factory',
    density: 2,
    items: [
      { label: 'Enforce skills', meta: 'hook', pr: true },
      { label: 'Custom lint rules' },
      { label: 'Git & branch guards' },
    ],
  },
  {
    level: 3,
    title: 'Types',
    brandIcon: 'i-logos-typescript-icon',
    owner: 'factory',
    density: 3,
    items: [
      { label: 'Typed errors', meta: 'Result' },
      { label: 'Impossible states' },
      { label: 'Strict contracts' },
    ],
  },
  {
    level: 4,
    title: 'Codify',
    logos: ['ripide.svg', 'nuxt.svg'],
    owner: 'factory',
    items: [
      { label: 'Deterministic CLIs' },
      { label: 'AST refactoring', meta: 'ripide' },
      { label: 'Fast local checks' },
    ],
  },
]

const colsPerTower = 6

defineSlide({
  title: 'Are we ready for a software factory?',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <!-- Top-right decision fork aligned with the standard heading -->
  <div class="fork deck-corner deck-fade" aria-label="Decision: Yes, continue. No, nail the prerequisites first.">
    <div class="branch yes-branch">
      <span class="tag yes">YES</span>
      <span class="arrow pass" aria-hidden="true">→</span>
      <span class="outcome yes-pill">Continue →</span>
    </div>

    <span class="fork-sep" aria-hidden="true" />

    <div class="branch no-branch">
      <span class="tag no">NO</span>
      <span class="arrow fail" aria-hidden="true">↓</span>
    </div>
  </div>

  <DeckHeading size="md">
    Are we ready for a software factory?
  </DeckHeading>

  <div class="stage">
    <ol class="ladder" aria-label="Four escalating anti-slop layers: Skills and Evals (PR skill, code and UI rules, regression evals), Lint and Hooks (enforce skills, custom lint rules, git and branch guards), Types (typed errors, impossible states, strict contracts), and Codify (deterministic CLIs, AST refactoring, fast local checks).">
      <li
        v-for="(pillar, index) in pillars"
        :key="pillar.title"
        class="pillar deck-rise"
        :style="{ '--i': index * 0.15 }"
      >
        <header class="pillar-head">
          <div class="marks" aria-hidden="true">
            <img
              v-for="logo in pillar.logos"
              :key="logo"
              :src="`/sources/sydney/${logo}`"
              alt=""
              width="30"
              height="30"
              class="brand-img"
            >
            <UIcon v-if="pillar.brandIcon" :name="pillar.brandIcon" class="brand-ico" />
          </div>
          <strong class="pillar-title">{{ pillar.title }}</strong>
        </header>

        <ul class="items">
          <li
            v-for="item in pillar.items"
            :key="item.label"
            class="item deck-panel"
            :data-pr="item.pr || undefined"
            :data-fail="item.fail || undefined"
          >
            <span class="item-label">{{ item.label }}</span>
            <code v-if="item.meta" class="item-meta">{{ item.meta }}</code>
          </li>
        </ul>

        <div
          class="tower"
          :style="{ '--rows': pillar.level, '--cols': colsPerTower }"
          role="img"
          :aria-label="`Enforcement strength ${pillar.level} of 4`"
        >
          <span
            v-for="n in pillar.level * colsPerTower"
            :key="n"
            class="cell"
            :class="pillar.owner === 'factory' ? 'deck-tex' : 'soft'"
            :data-d="pillar.owner === 'factory' ? pillar.density : undefined"
          />
        </div>
      </li>
    </ol>

    <!-- Foundation strip the 4 towers stand on: Clear scope + harlan-agent-kit -->
    <footer class="foundation deck-fade" :style="{ '--i': 0.7 }">
      <div class="scope">
        <strong class="scope-title">Clear scope</strong>
        <ul class="repos" aria-label="Clear-scope repositories">
          <li v-for="repo in scopedRepos" :key="repo.name" class="repo">
            <img :src="`/sources/sydney/${repo.logo}`" alt="" width="24" height="24">
            <span>{{ repo.name }}</span>
          </li>
        </ul>
      </div>

      <span class="kit-ref">
        <UIcon name="i-simple-icons-github" class="gh-ico" aria-hidden="true" />
        <code>harlan-zw/harlan-agent-kit</code>
      </span>
    </footer>
  </div>
</template>

<style scoped>
/* ─── Decision fork beside the heading ─────────────────────────────────────── */
.fork {
  top: 6px;
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.branch {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.tag {
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.tag.yes,
.arrow.pass {
  color: var(--deck-pass);
}

.tag.no,
.arrow.fail {
  color: var(--deck-fail);
}

.arrow {
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
}

.yes-pill {
  padding: 9px 20px;
  border: 1px solid color-mix(in oklab, var(--deck-pass) 48%, var(--ui-border));
  border-radius: 12px;
  background: color-mix(in oklab, var(--deck-pass) 8%, var(--ui-bg-elevated));
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.fork-sep {
  width: 1px;
  height: 34px;
  background: var(--ui-border-accented);
}

.no-branch {
  padding: 9px 18px;
  border: 1px solid color-mix(in oklab, var(--deck-fail) 45%, var(--ui-border));
  border-radius: 12px;
  background: color-mix(in oklab, var(--deck-fail) 8%, var(--ui-bg-elevated));
}

/* ─── Open 4-column escalating staircase ───────────────────────────────────── */
.stage {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: var(--deck-s-5);
  width: 100%;
  height: 700px;
}

.ladder {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: var(--deck-s-6);
  min-height: 0;
}

.pillar {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: var(--deck-s-5);
  min-width: 0;
}

.pillar-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: var(--deck-s-3);
  border-bottom: 1px solid var(--ui-border);
}

.marks {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 7px;
}

.brand-img {
  width: 30px;
  height: 30px;
  border-radius: 5px;
  object-fit: contain;
}

.brand-ico {
  width: 30px;
  height: 30px;
}

.pillar-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 32px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.items {
  display: grid;
  align-content: start;
  gap: 12px;
}

.item {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px;
  border-radius: 12px;
  background: color-mix(in oklab, var(--ui-bg-elevated) 60%, var(--ui-bg));
}

.item-label {
  overflow: hidden;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 560;
  letter-spacing: var(--tracking-snug);
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-meta {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 17px;
  white-space: nowrap;
}

.item[data-pr] {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
  border-left: 3px solid var(--deck-factory);
  background: color-mix(in oklab, var(--deck-factory) 9%, var(--ui-bg-elevated));
}

.item[data-fail] {
  border-color: color-mix(in oklab, var(--deck-fail) 45%, var(--ui-border));
  border-left: 3px solid var(--deck-fail);
}

.item[data-fail] .item-label {
  color: var(--deck-fail);
}

.tower {
  display: grid;
  align-self: end;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: 8px;
}

.cell {
  display: block;
  aspect-ratio: 1;
}

.cell.soft {
  border: 1px dashed var(--ui-border-accented);
  background: transparent;
}

/* ─── Bottom foundation strip ──────────────────────────────────────────────── */
.foundation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-5);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border-accented);
}

.scope {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.scope-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 26px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  white-space: nowrap;
}

.repos {
  display: flex;
  align-items: center;
  gap: 12px;
}

.repo {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 6px 14px;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  background: var(--ui-bg-elevated);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
}

.repo img {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  object-fit: contain;
}

.kit-ref {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: 21px;
  white-space: nowrap;
}

.gh-ico {
  width: 24px;
  height: 24px;
  color: var(--ui-text-toned);
}
</style>
