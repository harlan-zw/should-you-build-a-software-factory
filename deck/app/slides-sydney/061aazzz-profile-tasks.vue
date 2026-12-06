<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/**
 * Four starter presets as a clean open-canvas hairline ledger in DESIGN.md grammar:
 * square cell count & dither density visually encode reviewer pool size and model tier
 * without boxes, rounded pills, or arrows.
 */
interface PresetRow {
  label: 'strict' | 'balanced' | 'frugal' | 'rapid'
  owner: Owner
  repo: string
  logo: string
  reviewers: string
  cells: number
  density?: 1 | 2 | 3
  human?: boolean
  autoMerge: string
  verify: string
}

const rows: PresetRow[] = [
  { label: 'strict', owner: 'human', repo: 'unjs/unhead', logo: 'unhead.svg', reviewers: '3× flagship', cells: 3, human: true, autoMerge: 'human only', verify: 'release + smoke' },
  { label: 'balanced', owner: 'factory', repo: 'gscdump.com', logo: 'gscdump.svg', reviewers: '1× flagship', cells: 1, density: 3, autoMerge: 'E≥4 · C≥90', verify: 'deploy + smoke' },
  { label: 'frugal', owner: 'neutral', repo: 'mdream', logo: 'mdream.png', reviewers: '1× standard', cells: 1, density: 2, autoMerge: 'E≥4 · C≥90', verify: 'ci-only' },
  { label: 'rapid', owner: 'factory', repo: 'unlighthouse.dev', logo: 'unlighthouse.png', reviewers: '1× fast', cells: 1, density: 1, autoMerge: 'E≥3 · C≥80', verify: 'light-smoke' },
]

defineSlide({
  title: 'Each profile sets the gates',
  chapter: 'What next?',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="human" mono size="meta">
    forks → flagship · human merge
  </DeckChip>

  <DeckHeading size="md">
    Each profile sets the gates
  </DeckHeading>

  <div class="ledger" role="table" aria-label="Preset gates across strict, balanced, frugal, and rapid: reviewers, auto-merge bar, and post-merge verify">
    <div class="row head" role="row">
      <span class="deck-eyebrow" role="columnheader">Profile</span>
      <span class="deck-eyebrow" role="columnheader">Reviewers</span>
      <span class="deck-eyebrow" role="columnheader">Auto-merge</span>
      <span class="deck-eyebrow" role="columnheader">Verify</span>
    </div>

    <div
      v-for="(row, index) in rows"
      :key="row.label"
      class="row item deck-rise"
      role="row"
      :style="{ '--i': index * 0.14 }"
    >
      <div class="col-profile" role="rowheader">
        <DeckChip :owner="row.owner" mono size="meta">
          {{ row.label }}
        </DeckChip>
        <span class="repo">
          <img :src="`/sources/sydney/${row.logo}`" alt="" width="24" height="24" class="logo">
          <span>{{ row.repo }}</span>
        </span>
      </div>

      <div class="col-rev" role="cell">
        <span class="cells" aria-hidden="true">
          <span
            v-for="n in 3"
            :key="n"
            class="sq"
            :class="n <= row.cells ? (row.human ? 'human' : 'deck-tex') : 'empty'"
            :data-d="n <= row.cells && !row.human ? row.density : undefined"
          />
        </span>
        <strong class="val" :data-human="row.human || undefined">{{ row.reviewers }}</strong>
      </div>

      <code class="mono-val" :data-human="row.human || undefined" role="cell">{{ row.autoMerge }}</code>

      <code class="mono-val toned" role="cell">{{ row.verify }}</code>
    </div>
  </div>

  <p class="legend deck-fade">
    W = Worth · C = Confidence · E = Ease
  </p>
</template>

<style scoped>
.ledger {
  display: grid;
  width: 100%;
}

.row {
  display: grid;
  grid-template-columns: 420px 1.15fr 0.85fr 0.9fr;
  align-items: center;
  gap: var(--deck-s-6);
}

.head {
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border-accented);
}

.item {
  padding: var(--deck-s-5) 0;
  border-bottom: 1px solid var(--ui-border);
}

.col-profile {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.repo {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}

.logo {
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 5px;
  object-fit: contain;
}

.col-rev {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.cells {
  display: inline-flex;
  gap: 6px;
}

.sq {
  position: relative;
  display: block;
  width: 24px;
  height: 24px;
}

.sq.human {
  background: var(--deck-human);
}

.sq.empty::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  transform: translate(-50%, -50%);
}

.val {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  white-space: nowrap;
}

.val[data-human] {
  color: var(--deck-human);
}

.mono-val {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  font-weight: 600;
  white-space: nowrap;
}

.mono-val[data-human] {
  color: var(--deck-human);
}

.mono-val.toned {
  color: var(--ui-text-toned);
  font-weight: 500;
}

.legend {
  margin: var(--deck-s-5) 0 0;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}
</style>
