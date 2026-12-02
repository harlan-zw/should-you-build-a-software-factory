<script setup lang="ts">
import { computed } from 'vue'

/**
 * The factory drawn from its own build history. Each week is one bay of a
 * sawtooth-roofed shed, built from square cells like the title skyline.
 *
 * - Wall height is the square root of the week's merged PRs, so quiet weeks still stand.
 * - Inside each wall, the fix share (fixes / merged) sets how many rows are windows; the rest is ▓.
 * - Older weeks fade: opacity decays as e^(-age / 6) toward a floor.
 * - Chimneys stand on weeks where fixes peak: the first difference turns from up to down.
 *   Chimney height is the square root of that week's fixes.
 * - One amber cell is a person, standing at the door of the newest week.
 * - Each plume rises as 1 - e^(-t / 3), sways on a sine, widens and thins as e^(-t / tau)
 *   through ▓ ▒ ░ and sparse dots. Its length is the square root of the fixes, capped to the frame.
 */
interface Bay { merged: number, fixes: number }

type Texture = 'solid' | 'd3' | 'd2' | 'd1' | 'sparse' | 'window' | 'glaze' | 'human'

interface Cell { x: number, y: number, texture: Texture, opacity: number, delay: number }

const { bays, bayWidth = 4, rows = 22 } = defineProps<{
  /** One entry per week, oldest first. */
  bays: Bay[]
  /** Cells across one bay. The roof tooth rises one cell per column. */
  bayWidth?: number
  /** Cells from the ground to the top of the drawing. */
  rows?: number
}>()

const columns = computed(() => bays.length * bayWidth)

/** A stable 0 to 1 noise value for a cell. Same coordinates, same value. */
function hash(x: number, y: number) {
  let h = Math.imul(x * 374761393 + y * 668265263, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

const round2 = (value: number) => Math.round(value * 100) / 100

const cells = computed<Cell[]>(() => {
  const width = columns.value
  const grid = new Map<number, Cell>()
  function put(x: number, y: number, texture: Texture, opacity: number, delay: number) {
    if (x < 0 || x >= width || y < 0 || y >= rows)
      return
    grid.set(y * width + x, { x, y, texture, opacity: round2(opacity), delay: Math.round(delay) })
  }

  const maxMerged = Math.max(1, ...bays.map(bay => bay.merged))
  const maxFixes = Math.max(1, ...bays.map(bay => bay.fixes))
  const walls = bays.map(bay => 2 + Math.round(5 * Math.sqrt(bay.merged / maxMerged)))
  const fade = (i: number) => 0.4 + 0.6 * Math.exp(-(bays.length - 1 - i) / 6)
  const isPeak = (i: number) => {
    const fixes = bays[i]!.fixes
    return fixes > (bays[i - 1]?.fixes ?? 0) && fixes >= (bays[i + 1]?.fixes ?? 0)
  }

  // Chimneys and their plumes. Plumes go in first so the sheds draw over them.
  const chimneys = bays.flatMap((bay, i) => {
    if (!isPeak(i))
      return []
    const strength = Math.sqrt(bay.fixes / maxFixes)
    return [{ i, x: i * bayWidth + 1, base: walls[i]! + 1, height: 3 + Math.round(3 * strength), strength }]
  })

  const smoke = new Map<number, { v: number, s: number }>()
  for (const chimney of chimneys) {
    const top = chimney.base + chimney.height
    const length = Math.min(Math.round(10 + 14 * chimney.strength), width - chimney.x - 1)
    const tau = Math.max(1, length / 2.4)
    const rise = 1 + 1.5 * chimney.strength
    for (let s = 0; s < length; s++) {
      const settle = 1 - Math.exp(-s / 3)
      const yc = top + rise * settle + 0.8 * Math.sin(0.6 * s + chimney.i * 1.7) * (1 - Math.exp(-s / 4))
      const x = chimney.x + Math.round(s * 0.9)
      const spread = 0.5 + 0.13 * s
      const strength = Math.exp(-s / tau)
      for (let y = Math.floor(yc - spread - 1); y <= Math.ceil(yc + spread + 1); y++) {
        const falloff = 1 - Math.abs(y - yc) / (spread + 1)
        if (falloff <= 0)
          continue
        const key = y * width + x
        const v = strength * falloff
        if (v > (smoke.get(key)?.v ?? 0))
          smoke.set(key, { v, s })
      }
    }
  }
  const visible = new Set([...smoke].filter(([, { v }]) => v > 0.2).map(([key]) => key))
  for (const [key, { v, s }] of smoke) {
    const x = key % width
    // A lone speck reads as noise, so smoke needs a neighbour to show.
    const joined = (x > 0 && visible.has(key - 1)) || (x < width - 1 && visible.has(key + 1)) || visible.has(key - width) || visible.has(key + width)
    const texture: Texture | undefined = v > 0.72 ? 'd3' : v > 0.5 ? 'd2' : v > 0.32 ? 'd1' : v > 0.2 ? 'sparse' : undefined
    if (texture && joined)
      put(x, Math.floor(key / width), texture, 0.35 + 0.65 * v, 780 + s * 26)
  }

  // The sheds: one identical roof tooth per bay, walls as tall as the week's work.
  bays.forEach((bay, i) => {
    const wall = walls[i]!
    const windows = Math.round((wall - 1) * Math.min(1, bay.fixes / Math.max(1, bay.merged)))
    for (let k = 0; k < bayWidth; k++) {
      const x = i * bayWidth + k
      const height = wall + k
      for (let y = 0; y < height; y++) {
        let texture: Texture
        if (y === height - 1 && k < bayWidth - 1)
          texture = 'd2'
        else if (k === bayWidth - 1 && y >= wall)
          texture = 'glaze'
        else if (y >= wall)
          texture = 'd3'
        else if (y === 0 || k === 0)
          texture = 'solid'
        else
          texture = y >= wall - windows ? 'window' : 'd3'
        put(x, y, texture, fade(i) * (0.88 + 0.12 * hash(x, y)), 120 + y * 45)
      }
    }
  })

  for (const chimney of chimneys) {
    for (let y = chimney.base; y < chimney.base + chimney.height; y++)
      put(chimney.x, y, 'solid', fade(chimney.i), 120 + y * 45)
  }

  // One person at the door of the newest bay.
  put(width - 2, 0, 'human', 1, 1400)

  return [...grid.values()]
})

const textured = new Set<Texture>(['d1', 'd2', 'd3', 'solid'])
</script>

<template>
  <div class="how" data-owner="factory" aria-hidden="true" :style="{ '--cols': columns, '--rows': rows }">
    <div class="grid">
      <span
        v-for="cell in cells"
        :key="`${cell.x}:${cell.y}`"
        class="cell"
        :class="{ 'deck-tex': textured.has(cell.texture) }"
        :data-d="cell.texture.startsWith('d') ? cell.texture.slice(1) : undefined"
        :data-tex="textured.has(cell.texture) ? undefined : cell.texture"
        :style="{ 'gridColumn': cell.x + 1, 'gridRow': rows - cell.y, 'opacity': cell.opacity, '--t': `${cell.delay}ms` }"
      />
    </div>
  </div>
</template>

<style scoped>
.how {
  --gap: 4px;
  position: absolute;
  inset: 0;
  container-type: inline-size;
}

.grid {
  --cell: calc((100cqw - (var(--cols) - 1) * var(--gap)) / var(--cols));
  position: absolute;
  inset: auto 0 0;
  display: grid;
  grid-template-columns: repeat(var(--cols), var(--cell));
  grid-template-rows: repeat(var(--rows), var(--cell));
  gap: var(--gap);
}

.cell {
  display: block;
}

/* Micro-textures beside the ░ ▒ ▓ █ atom: a window ⊞, north-light glass ▥ and sparse smoke. */
.cell[data-tex='window'] {
  background:
    linear-gradient(var(--deck-factory) 0 0) 50% 0 / 3px 100% no-repeat,
    linear-gradient(var(--deck-factory) 0 0) 0 50% / 100% 3px no-repeat;
  box-shadow: inset 0 0 0 3px var(--deck-factory);
}

.cell[data-tex='glaze'] {
  background: repeating-linear-gradient(90deg, var(--deck-factory) 0 3px, transparent 0 6px);
}

.cell[data-tex='sparse'] {
  background: conic-gradient(at 3px 3px, transparent 75%, var(--deck-factory) 0) 0 0 / 12px 12px;
}

.cell[data-tex='human'] {
  background: var(--deck-human);
}

@media (prefers-reduced-motion: no-preference) {
  /* The factory builds up row by row, then the smoke puffs out. Stepped, not eased. */
  .cell {
    animation: how-in 1ms steps(1, start) both;
    animation-delay: var(--t);
  }
}

@keyframes how-in {
  from {
    visibility: hidden;
  }
}
</style>
