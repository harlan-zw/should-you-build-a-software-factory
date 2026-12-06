<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'
import { highlightLines } from '~/utils/highlightLines'

/**
 * Trusted `.pulld.yaml` config (read strictly from baseRef) paired with the four
 * discrete pulld@0.11.0 presets. Companion slide is Slide 42 (`061aazzz-profile-tasks.vue`),
 * sharing exact owner colors: strict = human (amber), balanced/rapid = factory (violet),
 * frugal = neutral ink.
 */
interface PresetCard {
  label: 'strict' | 'balanced' | 'frugal' | 'rapid'
  owner: Owner
  repo: string
  logo: string
  model: string
  rules: string
}

const configLines = highlightLines([
  'preset: balanced',
  'verify: pnpm check',
  'autoMerge: true',
  'prConformance: true',
  'mergeRisk:',
  '  sensitivePaths:',
  '    - \'relay/**\'',
  '    - \'src/*auth*\'',
].join('\n'), 'yaml')

const presets: PresetCard[] = [
  {
    label: 'strict',
    owner: 'human',
    repo: 'core OSS · unhead',
    logo: 'unhead.svg',
    model: 'flagship all stages',
    rules: '3 lenses · ≤6 files / ≤150 lines',
  },
  {
    label: 'balanced',
    owner: 'factory',
    repo: 'nuxtseo.com · pulld',
    logo: 'nuxt-seo.png',
    model: 'standard → flagship',
    rules: '≤12 files / ≤300 lines · tests required',
  },
  {
    label: 'frugal',
    owner: 'neutral',
    repo: 'mdream',
    logo: 'mdream.png',
    model: 'fast → standard',
    rules: '≤12 files / ≤300 lines · 2 repair rounds',
  },
  {
    label: 'rapid',
    owner: 'factory',
    repo: 'brundlefly',
    logo: 'brundlefly.png',
    model: 'fast (elevates on risk)',
    rules: '≤20 files / ≤600 lines · 1 repair round',
  },
]

defineSlide({
  title: 'Per-repo presets',
  chapter: 'What next?',
})
</script>

<template>
  <DeckHeading size="md">
    Per-repo presets
  </DeckHeading>

  <div class="layout">
    <!-- Left: trusted .pulld.yaml read strictly from baseRef -->
    <section class="config deck-panel deck-rise" aria-label="Minimal .pulld.yaml configuration read strictly from baseRef: preset balanced, verify pnpm check, autoMerge true, prConformance true, and mergeRisk sensitivePaths for relay and auth files">
      <header class="cfg-head">
        <code class="cfg-file">.pulld.yaml</code>
        <DeckChip owner="neutral" mono size="meta">
          read strictly from baseRef
        </DeckChip>
      </header>

      <pre class="yaml"><code v-for="(line, idx) in configLines" :key="idx" class="yaml-line" v-html="line" /></pre>

      <p class="cfg-foot">
        fork PRs never override baseRef policy
      </p>
    </section>

    <!-- Right: 4 discrete presets with owner colors and archetype repos -->
    <ol class="presets" aria-label="Four discrete pulld presets: strict for core OSS and unhead, balanced for nuxtseo.com and pulld, frugal for mdream, and rapid for brundlefly">
      <li
        v-for="(preset, index) in presets"
        :key="preset.label"
        class="preset deck-rise"
        :style="{ '--i': index * 0.14 }"
      >
        <div class="preset-top">
          <DeckChip :owner="preset.owner" mono size="meta">
            {{ preset.label }}
          </DeckChip>
          <span class="repo">
            <img :src="`/sources/sydney/${preset.logo}`" alt="" width="26" height="26" class="logo">
            <span>{{ preset.repo }}</span>
          </span>
        </div>

        <p class="preset-spec">
          <strong class="model" :data-human="preset.owner === 'human' || undefined">{{ preset.model }}</strong>
          <span class="sep" aria-hidden="true">·</span>
          <span class="rules">{{ preset.rules }}</span>
        </p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 0.92fr 1.15fr;
  align-items: center;
  gap: var(--deck-s-7);
  width: 100%;
  margin-top: var(--deck-s-5);
}

.config {
  display: grid;
  gap: var(--deck-s-5);
  padding: var(--deck-s-5) var(--deck-s-6);
}

.cfg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border);
}

.cfg-file {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  font-weight: 700;
}

.yaml {
  display: grid;
  gap: var(--deck-s-1);
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  line-height: 1.5;
}

.yaml-line {
  display: block;
  white-space: pre;
}

.cfg-foot {
  margin: 0;
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.presets {
  display: grid;
  border-top: 1px solid var(--ui-border-accented);
}

.preset {
  display: grid;
  gap: var(--deck-s-3);
  padding: var(--deck-s-4) 0;
  border-bottom: 1px solid var(--ui-border);
}

.preset-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
}

.repo {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  white-space: nowrap;
}

.logo {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 5px;
  object-fit: contain;
}

.preset-spec {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-2);
  margin: 0;
  font-family: var(--font-mono);
  white-space: nowrap;
}

.model {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-meta);
  font-weight: 700;
}

.model[data-human] {
  color: var(--deck-human);
}

.sep {
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-caption);
}

.rules {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-caption);
}
</style>
