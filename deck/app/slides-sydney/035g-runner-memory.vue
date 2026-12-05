<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Verified Australian retail anchors (AUD) for a 64GB (2x32GB) DDR5 desktop kit, 2022–2026:
 * - 2022: ~$650 (early DDR5 launch kits, $550–$800 AU)
 * - 2023: ~$300 (regular retail $300–$350; OzBargain deals $259–$299)
 * - 2024: ~$280 (historic AU retail floor, $250–$330)
 * - Nov 2025: $420 (Corsair Vengeance 64GB DDR5-6000 CL30, OzBargain)
 * - Late 2026: $1,099 (Corsair Vengeance 64GB 5600MHz CMK64GX5M2B5600C40 at Umart/MSY;
 *   Mwave Black Friday sale $1,079; 6000MHz CL30 kits $1,299–$1,699+)
 */
interface Point {
  t: number
  aud: number
  year: string
  callout?: string
  crisis?: boolean
}

const raw: Point[] = [
  { t: 0, aud: 650, year: '2022', callout: '$650' },
  { t: 1, aud: 300, year: '2023' },
  { t: 2, aud: 280, year: '2024', callout: '$280' },
  { t: 3, aud: 420, year: '2025', callout: '$420' },
  { t: 4, aud: 1099, year: '2026', callout: '$1,099+', crisis: true },
]

const W = 1360
const H = 500
const pad = { top: 68, right: 120, bottom: 56, left: 108 }
const plotW = W - pad.left - pad.right
const plotH = H - pad.top - pad.bottom
const maxT = 4
const maxAud = 1250

const x = (t: number) => pad.left + (t / maxT) * plotW
const y = (aud: number) => pad.top + plotH - (aud / maxAud) * plotH

const points = raw.map(p => ({ ...p, x: x(p.t), y: y(p.aud) }))
const calmPath = points.slice(0, 4).map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
const spikePath = points.slice(3).map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
const spikeArea = `${spikePath} L ${points.at(-1)!.x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${points[3]!.x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`

const yTicks = [0, 400, 800, 1200].map(v => ({
  value: v,
  label: v === 0 ? '$0' : `$${v.toLocaleString('en-AU')}`,
  y: y(v),
}))

const callouts = points.filter(p => p.callout)

defineSlide({
  title: 'Did you know we\'re in a memory crisis?',
  chapter: 'What went wrong',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Did you know we're in a memory crisis?
  </DeckHeading>
  <figure class="ram-chart deck-panel deck-rise" aria-label="Line chart of Australian retail price for a 64GB DDR5 RAM kit from 2022 to 2026: A$650 in 2022, A$300 in 2023, A$280 in 2024, A$420 in late 2025, spiking to A$1,099+ in 2026.">
    <figcaption class="ram-head">
      <span class="deck-eyebrow">64GB DDR5 (2×32GB)</span>
      <span class="deck-source">~AUD retail · AU stores</span>
    </figcaption>
    <svg :viewBox="`0 0 ${W} ${H}`" class="deck-chart svg" aria-hidden="true">
      <defs>
        <linearGradient id="ram-crisis-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--deck-fail)" stop-opacity="0.28" />
          <stop offset="100%" stop-color="var(--deck-fail)" stop-opacity="0" />
        </linearGradient>
      </defs>

      <g v-for="tick in yTicks" :key="tick.value">
        <line class="deck-grid" :x1="pad.left" :x2="W - pad.right" :y1="tick.y" :y2="tick.y" />
        <text :x="pad.left - 20" :y="tick.y + 7" text-anchor="end">{{ tick.label }}</text>
      </g>

      <path :d="spikeArea" fill="url(#ram-crisis-fill)" class="deck-fade" />
      <path :d="calmPath" class="line calm deck-draw" pathLength="1" />
      <path :d="spikePath" class="line spike deck-draw" :style="{ '--i': 2 }" pathLength="1" />

      <g v-for="pt in callouts" :key="pt.callout">
        <rect
          :x="pt.x - (pt.crisis ? 9 : 6)"
          :y="pt.y - (pt.crisis ? 9 : 6)"
          :width="pt.crisis ? 18 : 12"
          :height="pt.crisis ? 18 : 12"
          :class="pt.crisis ? 'node crisis' : 'node'"
        />
        <text
          :x="pt.x"
          :y="pt.y - (pt.crisis ? 24 : 20)"
          :text-anchor="pt.t === 0 ? 'start' : 'middle'"
          :class="pt.crisis ? 'val crisis' : 'val'"
        >{{ pt.callout }}</text>
      </g>

      <text
        v-for="pt in points"
        :key="pt.year"
        :x="pt.x"
        :y="H - 12"
        text-anchor="middle"
      >{{ pt.year }}</text>
    </svg>
  </figure>
</template>

<style scoped>
.ram-chart {
  display: grid;
  gap: var(--deck-s-4);
  width: 100%;
  max-width: 1480px;
  margin: var(--deck-s-4) auto 0;
  padding: var(--deck-s-6) var(--deck-s-7);
}

.ram-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.line {
  fill: none;
  stroke-width: 6;
  stroke-linecap: square;
  stroke-linejoin: round;
}

.line.calm {
  stroke: var(--ui-text-toned);
}

.line.spike {
  stroke: var(--deck-fail);
  stroke-width: 7;
}

.node {
  fill: var(--ui-text-highlighted);
}

.node.crisis {
  fill: var(--deck-fail);
}

.deck-chart .val {
  fill: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
}

.deck-chart .val.crisis {
  fill: var(--deck-fail);
  font-size: 52px;
}
</style>
