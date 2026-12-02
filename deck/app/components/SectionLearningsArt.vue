<script setup lang="ts">
import { computed } from 'vue'

/**
 * A sieve for Review findings. Each column holds two impact scores, 0 at the
 * left and 100 at the right. A lattice row is the screen. Findings that
 * score above the line stay on the screen as solid stacks; the rest pass
 * through and settle on the floor as dust. Score is grain size: the lower the
 * score, the finer the micro-texture.
 *
 * The maths:
 * - Caught stacks are linear: one cell holds `per` findings, and the top cell
 *   carries the remainder as ░ ▒ ▓, as in DeckCellHistogram. The lower of a
 *   column's two scores stacks first at a lower opacity.
 * - Passing dust hangs from the screen as drips, linear in count, so the pass
 *   side is mirrored about the screen. Drip opacity is sqrt(count / peak).
 *   Past the drip, a cell lights when a coordinate hash falls under an
 *   exponential decay with depth, so the dust thins out as loose grains.
 * - The floor heap is the pass side's counts, blurred by a Gaussian kernel
 *   (dust spreads as it falls) and scaled to `heap` rows.
 * - The screen's opacity is log scaled by the findings that wore through it.
 * The two sides use different scales, so the drawing shows shape, not totals.
 *
 * One amber cell sits in the screen at the line: the person who set it.
 */
const { scores, line, per = 20, columns = 50, screen = 11, reach = 7, heap = 3 } = defineProps<{
  /** Pairs of [impact score 0 to 100, findings at that score]. */
  scores: number[][]
  /** Findings that score above this stay on the screen. */
  line: number
  /** Findings one caught cell holds. */
  per?: number
  /** Columns across the frame. Each holds 100 / columns scores. */
  columns?: number
  /** Row of the screen, counted from the floor. */
  screen?: number
  /** Longest drip under the screen, in rows. */
  reach?: number
  /** Tallest floor heap, in rows. */
  heap?: number
}>()

type Texture = 'sparse' | 'dots' | 'd1' | 'd2' | 'd3' | 'solid' | 'lattice' | 'human'

interface Cell { x: number, y: number, tex: Texture, opacity: number, delay: number }

/** A stable 0 to 1 noise from a cell's coordinates. */
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

/** Grain size for a score band: finer for lower scores. */
function grain(score: number): Texture {
  if (score <= 20)
    return 'sparse'
  if (score <= 40)
    return 'dots'
  if (score <= 60)
    return 'd1'
  return 'd2'
}

/** Remainder density for a stack's top cell, from its fill. */
function remainder(fill: number): Texture {
  if (fill >= 0.999)
    return 'solid'
  if (fill > 0.66)
    return 'd3'
  if (fill > 0.33)
    return 'd2'
  return 'd1'
}

const cells = computed<Cell[]>(() => {
  const span = 100 / columns
  const bins = Array.from({ length: columns }, (_, x) => ({ x, count: 0, lower: 0, caught: false, score: (x + 1) * span }))
  for (const [score = 0, count = 0] of scores) {
    const x = Math.min(columns - 1, Math.max(0, Math.ceil(score / span) - 1))
    const bin = bins[x]!
    bin.count += count
    if (score <= (x + 0.5) * span)
      bin.lower += count
    bin.caught ||= score > line
  }
  const pass = bins.filter(bin => !bin.caught)
  const peak = Math.max(1, ...pass.map(bin => bin.count))
  const cut = pass.length

  // Gaussian blur of the pass side: the dust spreads as it falls.
  const sigma = 1.6
  const kernel = [-3, -2, -1, 0, 1, 2, 3].map(k => ({ k, w: Math.exp(-(k * k) / (2 * sigma * sigma)) }))
  const settled = pass.map((_, x) => {
    let sum = 0
    let weight = 0
    for (const { k, w } of kernel) {
      const bin = pass[x + k]
      if (!bin)
        continue
      sum += bin.count * w
      weight += w
    }
    return sum / weight
  })
  const settledPeak = Math.max(1, ...settled)

  const out: Cell[] = []
  for (const bin of bins) {
    const { x } = bin
    const flow = Math.log1p(bin.count) / Math.log1p(peak)
    // The screen, worn by what went through.
    if (x === cut - 1)
      out.push({ x, y: screen, tex: 'human', opacity: 1, delay: 1250 })
    else
      out.push({ x, y: screen, tex: 'lattice', opacity: bin.caught ? 0.85 : 0.2 + 0.45 * flow, delay: 100 + Math.floor(x / 5) * 30 })

    if (bin.caught) {
      // Caught findings: a linear stack on the screen.
      const units = bin.count / per
      const whole = Math.floor(units)
      const height = Math.ceil(units)
      for (let i = 0; i < height; i++) {
        out.push({
          x,
          y: screen + 1 + i,
          tex: i < whole ? 'solid' : remainder(units - whole),
          // The lower of the column's two scores stacks first, a shade dimmer.
          opacity: i + 0.5 < bin.lower / per ? 0.85 : 1,
          delay: 400 + i * 50,
        })
      }
      continue
    }

    // Dust settled on the floor.
    const strength = settled[x]! / settledPeak
    const rows = bin.count ? Math.max(1, Math.round(strength * heap)) : 0
    for (let y = 0; y < rows; y++)
      out.push({ x, y, tex: grain(bin.score), opacity: 0.2 + 0.3 * strength * (1 - y / (heap + 1)), delay: 1000 + y * 80 })

    // Dust passing through: a drip hangs from the screen, then loose grains fall.
    const fall = Math.sqrt(bin.count / peak)
    const drip = Math.round(bin.count / peak * reach)
    for (let depth = 0; depth < screen - rows; depth++) {
      const y = screen - 1 - depth
      const loose = fall * Math.exp(-(depth - drip) / 2.5) * 0.6
      if (depth < drip)
        out.push({ x, y, tex: grain(bin.score), opacity: 0.15 + 0.4 * fall * (1 - 0.6 * depth / drip), delay: 400 + depth * 60 })
      else if (hash(x, y) < loose)
        out.push({ x, y, tex: grain(bin.score), opacity: 0.12 + 0.25 * fall, delay: 400 + depth * 60 })
    }
  }
  return out
})
</script>

<template>
  <div class="sieve" data-owner="factory" aria-hidden="true" :style="{ '--cols': columns }">
    <span
      v-for="cell in cells"
      :key="`${cell.x}:${cell.y}`"
      class="cell"
      :data-t="cell.tex"
      :style="{ '--x': cell.x, '--y': cell.y, 'opacity': cell.opacity, 'animationDelay': `${cell.delay}ms` }"
    />
  </div>
</template>

<style scoped>
.sieve {
  --tone: var(--deck-factory);
  --dot: var(--deck-dot);
  --gap: 5px;
  --pitch: calc((100cqw + var(--gap)) / var(--cols));
  position: absolute;
  inset: 0;
  container-type: size;
}

.cell {
  position: absolute;
  bottom: calc(var(--y) * var(--pitch));
  left: calc(var(--x) * var(--pitch));
  width: calc(var(--pitch) - var(--gap));
  aspect-ratio: 1;
}

/* Micro-textures on the family dither dot. Coverage rises with score. */
[data-t='sparse'] {
  background: conic-gradient(at var(--dot) var(--dot), transparent 75%, var(--tone) 0) 0 0 / calc(var(--dot) * 3) calc(var(--dot) * 3);
}

[data-t='dots'] {
  background: radial-gradient(circle, var(--tone) 0 1.4px, transparent 1.8px) 0 0 / calc(var(--dot) * 2) calc(var(--dot) * 2);
}

[data-t='d1'] {
  background: repeating-conic-gradient(var(--tone) 0 25%, transparent 0 100%) 0 0 / calc(var(--dot) * 2) calc(var(--dot) * 2);
}

[data-t='d2'] {
  background: repeating-conic-gradient(var(--tone) 0 25%, transparent 0 50%) 0 0 / calc(var(--dot) * 2) calc(var(--dot) * 2);
}

[data-t='d3'] {
  background: repeating-conic-gradient(var(--tone) 0 75%, transparent 0 100%) 0 0 / calc(var(--dot) * 2) calc(var(--dot) * 2);
}

[data-t='solid'] {
  background: var(--tone);
}

/* The screen: a window grid, thin bars and square holes. */
[data-t='lattice'] {
  background: conic-gradient(from 90deg at var(--dot) var(--dot), transparent 0 25%, var(--tone) 0) 0 0 / calc(var(--dot) * 4) calc(var(--dot) * 4);
}

[data-t='human'] {
  background: var(--deck-human);
}

@media (prefers-reduced-motion: no-preference) {
  /* The screen lays down, the catch stacks up, the dust falls and settles. Stepped, not eased. */
  .cell {
    animation: sieve-in 1ms steps(1, start) both;
  }
}

@keyframes sieve-in {
  from {
    visibility: hidden;
  }
}
</style>
