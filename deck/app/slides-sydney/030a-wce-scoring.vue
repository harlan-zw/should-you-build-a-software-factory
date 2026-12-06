<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Scoring issues & PRs on three unmultiplied axes (W · C · E, adapted from RICE).
 * Drawn strictly in DESIGN.md's native square-cell atom:
 * - Left: W5 · E2 = a tall 2×5 tower of 10 flat-amber cells (human decision, Delicate · V100).
 * - Right: W2 · E5 = a wide 5×2 slab of 10 violet-dither cells (factory work, Fast · V40).
 * - Center: both collapse into the exact same multiplied scalar (10).
 */
const axes = [
  { key: 'W', name: 'Worth', scale: '0–5' },
  { key: 'C', name: 'Confidence', scale: '0–100' },
  { key: 'E', name: 'Ease', scale: '0–5' },
] as const

const rows = [5, 4, 3, 2, 1] as const
const cols = [1, 2, 3, 4, 5] as const

function buildGrid(worth: number, ease: number) {
  return rows.flatMap(r =>
    cols.map(c => ({
      key: `${r}-${c}`,
      filled: r <= worth && c <= ease,
    })),
  )
}

const delicateCells = buildGrid(5, 2)
const fastCells = buildGrid(2, 5)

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

  <div class="wce">
    <!-- Band 1: Open W · C · E axis ledger -->
    <ol class="ledger deck-rise" aria-label="Three independent axes: Worth 0 to 5, Confidence 0 to 100, Ease 0 to 5">
      <li v-for="axis in axes" :key="axis.key" class="axis">
        <span class="axis-key deck-fig">{{ axis.key }}</span>
        <strong class="axis-name">{{ axis.name }}</strong>
        <span class="axis-scale deck-eyebrow">{{ axis.scale }}</span>
      </li>
    </ol>

    <!-- Band 2: Symmetric 5×5 cell-area proof -->
    <div class="proof" role="img" aria-label="Two opposite 10-cell rectangles: W5 E2 (tall 2 by 5 flat amber tower, high worth and hard, Delicate V100) and W2 E5 (wide 5 by 2 violet dither slab, low worth and easy, Fast V40) both collapse to W times E equals 10.">
      <!-- Left: W5 · E2 (Human / Delicate · V100) -->
      <div class="case left-case deck-rise" :style="{ '--i': 1 }">
        <div class="readout align-right">
          <DeckChip owner="human" size="meta">
            Delicate · V100
          </DeckChip>
          <p class="tuple deck-fig">
            W5<span class="dot">·</span>E2
          </p>
          <p class="meta deck-eyebrow">
            high worth<br>hard
          </p>
        </div>

        <div class="matrix-wrap" data-owner="human">
          <div class="y-ticks" aria-hidden="true">
            <span v-for="r in rows" :key="r" class="tick deck-axis" :data-hot="r === 5 || undefined">{{ r }}</span>
          </div>
          <div class="matrix-frame">
            <div class="grid">
              <span
                v-for="cell in delicateCells"
                :key="cell.key"
                class="cell"
                :class="cell.filled ? 'filled human' : 'empty'"
                aria-hidden="true"
              />
            </div>
            <div class="x-ticks" aria-hidden="true">
              <span v-for="c in cols" :key="c" class="tick deck-axis" :data-hot="c === 2 || undefined">{{ c }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Center: Collapsed W × E = 10 -->
      <div class="collapse deck-fade" :style="{ '--i': 2 }">
        <span class="deck-eyebrow">W × E</span>
        <div class="eq-row">
          <span class="hair" aria-hidden="true" />
          <span class="product deck-fig">10</span>
          <span class="hair" aria-hidden="true" />
        </div>
        <span class="same deck-eyebrow">same product</span>
      </div>

      <!-- Right: W2 · E5 (Factory / Fast · V40) -->
      <div class="case right-case deck-rise" :style="{ '--i': 1 }">
        <div class="matrix-wrap" data-owner="factory">
          <div class="y-ticks" aria-hidden="true">
            <span v-for="r in rows" :key="r" class="tick deck-axis" :data-hot="r === 2 || undefined">{{ r }}</span>
          </div>
          <div class="matrix-frame">
            <div class="grid">
              <span
                v-for="cell in fastCells"
                :key="cell.key"
                class="cell"
                :class="cell.filled ? 'filled factory deck-tex' : 'empty'"
                :data-d="cell.filled ? 2 : undefined"
                aria-hidden="true"
              />
            </div>
            <div class="x-ticks" aria-hidden="true">
              <span v-for="c in cols" :key="c" class="tick deck-axis" :data-hot="c === 5 || undefined">{{ c }}</span>
            </div>
          </div>
        </div>

        <div class="readout align-left">
          <DeckChip owner="factory" size="meta">
            Fast · V40
          </DeckChip>
          <p class="tuple deck-fig">
            W2<span class="dot">·</span>E5
          </p>
          <p class="meta deck-eyebrow">
            low worth<br>easy
          </p>
        </div>
      </div>
    </div>

    <p class="axis-note deck-fade" :style="{ '--i': 2 }">
      Worth → V0–100 badge · Ease → deterministic risk floor · Confidence → block &amp; auto-merge gate
    </p>
  </div>
</template>

<style scoped>
.wce {
  display: grid;
  gap: var(--deck-s-6);
  width: 100%;
}

.axis-note {
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  line-height: 1.3;
  text-align: center;
}

/* Band 1: Open W · C · E axis ledger */
.ledger {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-7);
  padding-bottom: var(--deck-s-6);
  border-bottom: 1px solid var(--ui-border);
}

.axis {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-4);
}

.axis-key {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat);
  line-height: 1;
}

.axis-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.axis-scale {
  margin-left: auto;
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-meta);
}

/* Band 2: Symmetric 5×5 cell-area comparison */
.proof {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-6);
}

.case {
  display: grid;
  align-items: center;
  gap: var(--deck-s-6);
}

.left-case {
  grid-template-columns: minmax(0, 1fr) auto;
}

.right-case {
  grid-template-columns: auto minmax(0, 1fr);
}

.readout {
  display: grid;
  gap: var(--deck-s-4);
}

.align-right {
  justify-items: end;
  text-align: right;
}

.align-left {
  justify-items: start;
  text-align: left;
}

.tuple {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-card);
  line-height: 1;
  white-space: nowrap;
}

.tuple .dot {
  margin: 0 var(--deck-s-1);
  color: var(--ui-text-dimmed);
}

.meta {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-meta);
  line-height: 1.45;
  text-transform: none;
  letter-spacing: 0;
}

/* 5×5 Square Cell Matrix with hairline L-axis */
.matrix-wrap {
  display: grid;
  grid-template-columns: auto auto;
  align-items: start;
  gap: var(--deck-s-2);
}

.y-ticks {
  display: grid;
  grid-template-rows: repeat(5, 52px);
  align-items: center;
  gap: var(--deck-s-1);
  padding-bottom: var(--deck-s-2);
  text-align: right;
}

.matrix-frame {
  display: grid;
  gap: var(--deck-s-2);
}

.grid {
  display: grid;
  grid-template-columns: repeat(5, 52px);
  grid-template-rows: repeat(5, 52px);
  gap: var(--deck-s-1);
  padding: 0 0 var(--deck-s-2) var(--deck-s-2);
  border-bottom: 1px solid var(--deck-track);
  border-left: 1px solid var(--deck-track);
}

.x-ticks {
  display: grid;
  grid-template-columns: repeat(5, 52px);
  gap: var(--deck-s-1);
  padding-left: var(--deck-s-2);
  text-align: center;
}

.tick {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  font-variant-numeric: tabular-nums;
}

.tick[data-hot] {
  color: var(--ui-text-highlighted);
  font-weight: 700;
}

.cell {
  position: relative;
  display: block;
  width: 52px;
  height: 52px;
}

.cell.filled.human {
  background: var(--deck-human);
}

.cell.empty::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  transform: translate(-50%, -50%);
}

/* Center collapsed scalar bridge */
.collapse {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-3);
}

.eq-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--deck-s-4);
  width: 100%;
}

.hair {
  display: block;
  height: 1px;
  background: var(--ui-border-accented);
}

.product {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-stat-lg);
  line-height: 0.9;
}

.same {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-meta);
}
</style>
