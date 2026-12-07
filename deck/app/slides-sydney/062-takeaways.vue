<script setup lang="ts">
import type { DeckGlyphName } from '~/components/DeckGlyph.vue'
import { defineSlide } from '#imports'

/**
 * Show, don't tell: three progression cards with bespoke single-pen glyphs
 * ("one pen, one landing cell") and tiered elevation (Cards 1-2 flat, Card 3 emphasis).
 */
const basics: { label: string, glyph: DeckGlyphName }[] = [
  { label: 'AGENTS.md', glyph: 'agents' },
  { label: 'Skills', glyph: 'skill' },
  { label: 'Lint, typecheck', glyph: 'ci' },
]

const primitives: { label: string, glyph: DeckGlyphName }[] = [
  { label: '/ship', glyph: 'ship' },
  { label: 'Automations', glyph: 'automations' },
  { label: 'GitHub Actions', glyph: 'actions' },
]

const ladder: { label: string, glyph: DeckGlyphName, owner: 'human' | 'neutral' | 'factory' }[] = [
  { label: 'Prompt', glyph: 'prompt', owner: 'human' },
  { label: 'Skill', glyph: 'skill', owner: 'neutral' },
  { label: 'Codify (CLI)', glyph: 'codify', owner: 'neutral' },
  { label: 'Automation', glyph: 'automations', owner: 'factory' },
]

defineSlide({
  title: 'How I\'d start',
  chapter: 'What next?',
})
</script>

<template>
  <DeckAtmosphere palette="mist" edge="top" intensity="subtle" />
  <DeckHeading size="md">
    How I'd start
  </DeckHeading>
  <ol class="verdicts">
    <!-- 1. Nail the basics -->
    <li class="verdict deck-panel deck-rise" :style="{ '--i': 0 }">
      <span class="steps" aria-hidden="true">
        <span v-for="n in 3" :key="n" class="step" :data-on="n <= 1 || undefined" />
      </span>
      <strong class="deck-card-title">Nail the basics</strong>
      <ul class="viz list" aria-label="AGENTS.md, Skills, Lint and typecheck">
        <li v-for="item in basics" :key="item.label" class="row deck-surface-inset">
          <DeckGlyph :name="item.glyph" owner="human" :size="24" class="row-ico" />
          <span>{{ item.label }}</span>
        </li>
      </ul>
    </li>

    <!-- 2. Leverage existing primitives -->
    <li class="verdict deck-panel deck-rise" :style="{ '--i': 1 }">
      <span class="steps" aria-hidden="true">
        <span v-for="n in 3" :key="n" class="step" :data-on="n <= 2 || undefined" />
      </span>
      <strong class="deck-card-title">Leverage existing primitives</strong>
      <ul class="viz list" aria-label="/ship, Automations, GitHub Actions">
        <li v-for="item in primitives" :key="item.label" class="row deck-surface-inset">
          <DeckGlyph :name="item.glyph" owner="factory" :size="24" class="row-ico" />
          <span>{{ item.label }}</span>
        </li>
      </ul>
    </li>

    <!-- 3. Offload your boring work -->
    <li class="verdict deck-panel deck-surface-emphasis deck-rise" :style="{ '--i': 2 }">
      <span class="steps" aria-hidden="true">
        <span v-for="n in 3" :key="n" class="step" :data-on="n <= 3 || undefined" />
      </span>
      <strong class="deck-card-title">Offload your boring work</strong>
      <div class="viz ladder" aria-label="Prompt to Skill to Codify CLI to Automation">
        <template v-for="(item, idx) in ladder" :key="item.label">
          <span v-if="idx" class="lad-arrow" aria-hidden="true">↓</span>
          <span class="lad-node deck-surface-inset" :data-owner="item.owner">
            <DeckGlyph :name="item.glyph" :owner="item.owner" :size="24" class="row-ico" />
            <span>{{ item.label }}</span>
          </span>
        </template>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.verdicts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-6);
  margin-top: var(--deck-s-4);
}

.verdict {
  display: grid;
  grid-template-rows: auto auto 1fr;
  gap: var(--deck-s-5);
  min-height: 500px;
  padding: var(--deck-s-7) var(--deck-s-6);
}

/* Order drawn in ink cells: one cell per verdict, filled up to this one. */
.steps {
  display: flex;
  gap: var(--deck-s-1);
}

.step {
  width: 26px;
  height: 26px;
  box-shadow: inset 0 0 0 2px var(--ui-border-accented);
}

.step[data-on] {
  background: var(--ui-text-highlighted);
  box-shadow: none;
}

.verdict .deck-card-title {
  font-size: var(--deck-fs-card);
  line-height: 1.05;
}

.viz {
  display: grid;
  align-content: center;
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

.list {
  gap: var(--deck-s-3);
}

.row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border: 1px solid var(--ui-border-accented);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 25px;
  font-weight: 600;
}

.row-ico {
  color: var(--ui-text-toned);
}

/* Card 3: Prompt -> Skill -> Codify -> Automation ladder */
.ladder {
  justify-items: stretch;
  gap: 5px;
}

.lad-node {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 9px 16px;
  border: 1px solid var(--ui-border-accented);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 600;
}

.lad-node[data-owner='human'] {
  border-color: color-mix(in oklab, var(--deck-human) 55%, var(--ui-border));
  color: var(--deck-human);
}

.lad-node[data-owner='factory'] {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
  color: var(--deck-factory);
}

.lad-arrow {
  justify-self: center;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 22px;
  line-height: 1;
}
</style>
