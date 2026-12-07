<script setup lang="ts">
import type { DeckGlyphName } from '~/components/DeckGlyph.vue'
import { defineSlide } from '#imports'

/**
 * Show, don't tell: three progression cards leaning directly into the deck's design system:
 * - Amber (human foundation) -> Violet dithered cells (primitives) -> Full factory escalation.
 * - Framed architectural `DeckGlyph` plates in clean open rows (no nested boxes-inside-boxes).
 * - Card 3 escalates along a vertical spine with `░ ▒ ▓ █` cell-density marks from Prompt -> Automation.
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

interface LadderStep {
  label: string
  glyph: DeckGlyphName
  owner: 'human' | 'neutral' | 'factory'
  cells: number
  density?: 1 | 2 | 3
}

const ladder: LadderStep[] = [
  { label: 'Prompt', glyph: 'prompt', owner: 'human', cells: 1 },
  { label: 'Skill', glyph: 'skill', owner: 'neutral', cells: 2, density: 1 },
  { label: 'Codify (CLI)', glyph: 'codify', owner: 'factory', cells: 3, density: 2 },
  { label: 'Automation', glyph: 'automations', owner: 'factory', cells: 4, density: 3 },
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
    <!-- 1. Nail the basics (amber human foundation) -->
    <li class="verdict deck-panel deck-rise" data-owner="human" :style="{ '--i': 0 }">
      <span class="steps" aria-hidden="true">
        <span class="step filled-human" />
        <span class="step empty" />
        <span class="step empty" />
      </span>
      <strong class="deck-card-title">Nail the basics</strong>
      <ul class="viz list" aria-label="AGENTS.md, Skills, Lint and typecheck">
        <li v-for="item in basics" :key="item.label" class="item-row">
          <DeckGlyph :name="item.glyph" owner="human" :size="28" framed class="plate" />
          <span class="item-label">{{ item.label }}</span>
        </li>
      </ul>
    </li>

    <!-- 2. Leverage existing primitives (dithered violet stepping stone) -->
    <li class="verdict deck-panel deck-rise" data-owner="factory" :style="{ '--i': 1 }">
      <span class="steps" aria-hidden="true">
        <span class="step deck-tex" data-d="2" />
        <span class="step deck-tex" data-d="2" />
        <span class="step empty" />
      </span>
      <strong class="deck-card-title">Leverage existing primitives</strong>
      <ul class="viz list" aria-label="/ship, Automations, GitHub Actions">
        <li v-for="item in primitives" :key="item.label" class="item-row">
          <DeckGlyph :name="item.glyph" owner="factory" :size="28" framed class="plate" />
          <span class="item-label">{{ item.label }}</span>
        </li>
      </ul>
    </li>

    <!-- 3. Offload your work (full factory escalation spine) -->
    <li class="verdict deck-panel deck-surface-emphasis deck-rise" data-owner="factory" :style="{ '--i': 2 }">
      <span class="steps" aria-hidden="true">
        <span class="step deck-tex" data-d="3" />
        <span class="step deck-tex" data-d="3" />
        <span class="step deck-tex" data-d="3" />
      </span>
      <strong class="deck-card-title">Offload your work</strong>
      <ol class="viz ladder" aria-label="Prompt to Skill to Codify CLI to Automation">
        <li v-for="item in ladder" :key="item.label" class="lad-step" :data-owner="item.owner">
          <DeckGlyph :name="item.glyph" :owner="item.owner" :size="24" framed class="plate lad-plate" />
          <span class="lad-label">{{ item.label }}</span>
          <span class="lad-meter" aria-hidden="true">
            <i
              v-for="n in 4"
              :key="n"
              class="m-cell"
              :class="[
                n <= item.cells
                  ? (item.owner === 'human' ? 'human-fill' : 'deck-tex')
                  : 'empty',
              ]"
              :data-owner="n <= item.cells ? item.owner : undefined"
              :data-d="n <= item.cells && item.owner !== 'human' ? item.density : undefined"
            />
          </span>
        </li>
      </ol>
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
  /* Shared 108px title band keeps the horizontal hairline aligned across all 3 cards. */
  grid-template-rows: auto 108px 1fr;
  gap: var(--deck-s-5);
  min-height: 540px;
  padding: var(--deck-s-6) var(--deck-s-6);
}

/* Order drawn in the deck's signature cell language: amber human -> violet dither -> dense violet. */
.steps {
  display: flex;
  gap: 8px;
}

.step {
  position: relative;
  display: block;
  width: 24px;
  height: 24px;
}

.step.filled-human {
  background: var(--deck-human);
}

.step.empty {
  border: 1px solid var(--ui-border-accented);
}

.step.empty::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}

.verdict .deck-card-title {
  align-self: start;
  font-size: 48px;
  line-height: 1.08;
}

.viz {
  display: grid;
  align-content: center;
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

/* Cards 1 & 2: open architectural rows with framed DeckGlyph plates and subtle hairlines */
.list {
  gap: 0;
}

.item-row {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 18px 0;
}

.item-row + .item-row {
  border-top: 1px solid color-mix(in oklab, var(--ui-border) 72%, transparent);
}

.plate {
  flex: none;
  color: var(--ui-text-highlighted);
}

.item-label {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.15;
}

/* Card 3: continuous vertical spine + framed glyphs + 4-cell dither escalation meter */
.ladder {
  position: relative;
  gap: 18px;
}

.ladder::before {
  position: absolute;
  top: calc(var(--deck-s-5) + 22px);
  bottom: 22px;
  left: 20px;
  width: 2px;
  background: linear-gradient(
    to bottom,
    color-mix(in oklab, var(--deck-human) 65%, transparent),
    var(--ui-border-accented) 40%,
    color-mix(in oklab, var(--deck-factory) 75%, transparent)
  );
  content: '';
}

.lad-step {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
}

.lad-plate {
  background: var(--ui-bg);
}

.lad-step[data-owner='human'] .lad-plate {
  border-color: color-mix(in oklab, var(--deck-human) 55%, var(--ui-border));
}

.lad-step[data-owner='factory'] .lad-plate {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
}

.lad-label {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;
}

.lad-step[data-owner='human'] .lad-label {
  color: var(--deck-human);
}

.lad-step[data-owner='factory']:last-child .lad-label {
  color: var(--deck-factory);
}

.lad-meter {
  display: grid;
  grid-template-columns: repeat(4, 12px);
  gap: 4px;
}

.m-cell {
  position: relative;
  display: block;
  width: 12px;
  height: 12px;
}

.m-cell.human-fill {
  background: var(--deck-human);
}

.m-cell.empty::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}
</style>
