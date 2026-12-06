<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/**
 * Four pulld@0.11.0 presets as a clean open-canvas hairline ledger in DESIGN.md grammar:
 * one review cell per preset encodes model tier via owner and dither density
 * (strict = flat amber human gate, balanced/frugal/rapid = factory/neutral dither).
 */
interface PresetRow {
  label: 'strict' | 'balanced' | 'frugal' | 'rapid'
  owner: Owner
  repo: string
  logo: string
  model: string
  density?: 1 | 2 | 3
  human?: boolean
  autoMerge: string
  caps: string
}

const rows: PresetRow[] = [
  {
    label: 'strict',
    owner: 'human',
    repo: 'unhead / core OSS',
    logo: 'unhead.svg',
    model: 'flagship · 3 lenses',
    human: true,
    autoMerge: 'E≥5 · C≥95 · docs/deps + tests',
    caps: '≤6 files · ≤150 lines · 3 rounds',
  },
  {
    label: 'balanced',
    owner: 'factory',
    repo: 'nuxtseo.com / pulld',
    logo: 'nuxt-seo.png',
    model: 'standard → flagship',
    density: 3,
    autoMerge: 'E≥4 · C≥90 · tests req',
    caps: '≤12 files · ≤300 lines · 3 rounds',
  },
  {
    label: 'frugal',
    owner: 'neutral',
    repo: 'mdream',
    logo: 'mdream.png',
    model: 'fast → standard',
    density: 2,
    autoMerge: 'E≥4 · C≥90 · tests opt',
    caps: '≤12 files · ≤300 lines · 2 rounds',
  },
  {
    label: 'rapid',
    owner: 'factory',
    repo: 'brundlefly',
    logo: 'brundlefly.png',
    model: 'fast → flagship*',
    density: 1,
    autoMerge: 'E≥3 · C≥80 · tests opt',
    caps: '≤20 files · ≤600 lines · 1 round',
  },
]

defineSlide({
  title: 'Each preset sets the gates',
  chapter: 'What next?',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="factory" mono size="meta">
    fork · protected path · E≤2 · W≥5 → flagship
  </DeckChip>

  <DeckHeading size="md">
    Each preset sets the gates
  </DeckHeading>

  <div class="ledger" role="table" aria-label="Preset gates across strict, balanced, frugal, and rapid: stage 1 to full model tier, opt-in auto-merge bar, and diff caps plus repair rounds">
    <div class="row head" role="row">
      <span class="deck-eyebrow" role="columnheader">Preset</span>
      <span class="deck-eyebrow" role="columnheader">Model (stage 1 → full)</span>
      <span class="deck-eyebrow" role="columnheader">Auto-merge (opt-in)</span>
      <span class="deck-eyebrow" role="columnheader">Caps &amp; repair</span>
    </div>

    <div
      v-for="(row, index) in rows"
      :key="row.label"
      class="row item deck-rise"
      role="row"
      :style="{ '--i': index * 0.14 }"
    >
      <div class="col-preset" role="rowheader">
        <DeckChip :owner="row.owner" mono size="meta">
          {{ row.label }}
        </DeckChip>
        <span class="repo">
          <img :src="`/sources/sydney/${row.logo}`" alt="" width="22" height="22" class="logo">
          <span>{{ row.repo }}</span>
        </span>
      </div>

      <div class="col-model" role="cell">
        <span
          class="sq"
          :class="row.human ? 'human' : 'deck-tex'"
          :data-d="!row.human ? row.density : undefined"
          aria-hidden="true"
        />
        <strong class="val" :data-human="row.human || undefined">{{ row.model }}</strong>
      </div>

      <code class="mono-val" :data-human="row.human || undefined" role="cell">{{ row.autoMerge }}</code>

      <code class="mono-val toned" role="cell">{{ row.caps }}</code>
    </div>
  </div>

  <p class="legend deck-fade">
    E = Ease · C = Confidence · comment shows V0–100 (Value) · verify runs pre-merge in bwrap
  </p>
</template>

<style scoped>
.ledger {
  display: grid;
  width: 100%;
}

.row {
  display: grid;
  grid-template-columns: 265px 0.92fr 1.12fr 1.16fr;
  align-items: center;
  gap: var(--deck-s-5);
}

.head {
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border-accented);
}

.item {
  padding: var(--deck-s-4) 0;
  border-bottom: 1px solid var(--ui-border);
}

.col-preset {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-2);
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
  width: 22px;
  height: 22px;
  border-radius: 4px;
  object-fit: contain;
}

.col-model {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.sq {
  flex: none;
  display: block;
  width: 24px;
  height: 24px;
}

.sq.human {
  background: var(--deck-human);
}

.val {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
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
  font-size: var(--deck-fs-meta);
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
