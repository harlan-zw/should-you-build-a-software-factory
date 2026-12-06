<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/**
 * Four starter presets on the exact (speed, mustWork, budget) simplex summing to 100
 * (higher budget = more frugal). Owner colors match Slide 43 identically:
 * strict = human (amber merge gate), balanced/rapid = factory (violet), frugal = neutral ink.
 */
interface RepoProfile {
  name: string
  logo: string
  label: 'strict' | 'balanced' | 'frugal' | 'rapid'
  owner: Owner
  /** Exact spec simplex weights summing to 100. */
  speed: number
  mustWork: number
  budget: number
}

const repos: RepoProfile[] = [
  { name: 'unjs/unhead', logo: 'unhead.svg', label: 'strict', owner: 'human', speed: 15, mustWork: 70, budget: 15 },
  { name: 'gscdump.com', logo: 'gscdump.svg', label: 'balanced', owner: 'factory', speed: 40, mustWork: 45, budget: 15 },
  { name: 'mdream', logo: 'mdream.png', label: 'frugal', owner: 'neutral', speed: 15, mustWork: 35, budget: 50 },
  { name: 'unlighthouse.dev', logo: 'unlighthouse.png', label: 'rapid', owner: 'factory', speed: 55, mustWork: 10, budget: 35 },
]

const cx = 180
const cy = 172
const radius = 96

const angles = {
  speed: -Math.PI / 2,
  mustWork: (150 * Math.PI) / 180,
  budget: (30 * Math.PI) / 180,
}

const norm = (weight: number) => Math.min(0.98, 0.14 + (weight / 70) * 0.84)

function polar(angle: number, scale: number) {
  const x = cx + Math.cos(angle) * radius * scale
  const y = cy + Math.sin(angle) * radius * scale
  return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const
}

function trianglePoints(speed: number, mustWork: number, budget: number) {
  const a = polar(angles.speed, speed)
  const b = polar(angles.mustWork, mustWork)
  const c = polar(angles.budget, budget)
  return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]}`
}

const outerPts = trianglePoints(1, 1, 1)
const midPts = trianglePoints(0.55, 0.55, 0.55)
const speedTip = polar(angles.speed, 1)
const mustWorkTip = polar(angles.mustWork, 1)
const budgetTip = polar(angles.budget, 1)

const cards = repos.map((repo) => {
  const s = norm(repo.speed)
  const m = norm(repo.mustWork)
  const b = norm(repo.budget)
  return {
    ...repo,
    poly: trianglePoints(s, m, b),
    pts: [
      polar(angles.speed, s),
      polar(angles.mustWork, m),
      polar(angles.budget, b),
    ],
  }
})

defineSlide({
  title: 'Per-repo risk profiles',
  chapter: 'What next?',
})
</script>

<template>
  <DeckHeading size="md">
    Per-repo risk profiles
  </DeckHeading>

  <ol class="profiles" aria-label="Four canonical repo risk profiles on the Ship speed, Must work, Budget triangle: strict (15, 70, 15), balanced (40, 45, 15), frugal (15, 35, 50), and rapid (55, 10, 35)">
    <li
      v-for="(repo, index) in cards"
      :key="repo.name"
      class="col deck-rise"
      :style="{ '--i': index * 0.16 }"
    >
      <header class="col-head">
        <img :src="`/sources/sydney/${repo.logo}`" alt="" width="32" height="32" class="logo">
        <strong class="repo-name">{{ repo.name }}</strong>
      </header>

      <svg class="tri" viewBox="0 0 360 300" width="360" height="300" role="img" :aria-label="`${repo.name} (${repo.label}): Ship speed ${repo.speed}, Must work ${repo.mustWork}, Budget ${repo.budget}`">
        <polygon :points="outerPts" class="grid-outer" />
        <polygon :points="midPts" class="grid-mid" />
        <line :x1="cx" :y1="cy" :x2="speedTip[0]" :y2="speedTip[1]" class="axis" />
        <line :x1="cx" :y1="cy" :x2="mustWorkTip[0]" :y2="mustWorkTip[1]" class="axis" />
        <line :x1="cx" :y1="cy" :x2="budgetTip[0]" :y2="budgetTip[1]" class="axis" />

        <polygon :points="repo.poly" class="shape" :data-owner="repo.owner" />
        <rect
          v-for="(pt, idx) in repo.pts"
          :key="idx"
          :x="pt[0] - 4"
          :y="pt[1] - 4"
          width="8"
          height="8"
          class="dot"
          :data-owner="repo.owner"
        />

        <text :x="cx" y="42" text-anchor="middle" class="v-label" :data-hot="repo.speed >= 40 || undefined">Ship speed</text>
        <text x="64" y="264" text-anchor="middle" class="v-label" :data-hot="repo.mustWork >= 45 || undefined">Must work</text>
        <text x="296" y="264" text-anchor="middle" class="v-label" :data-hot="repo.budget >= 35 || undefined">Budget</text>
      </svg>

      <footer class="tier-row">
        <DeckChip :owner="repo.owner" mono size="meta">
          {{ repo.label }}
        </DeckChip>
      </footer>
    </li>
  </ol>
</template>

<style scoped>
.profiles {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  width: 100%;
  margin-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border-accented);
}

.col {
  display: grid;
  grid-template-rows: auto 1fr auto;
  justify-items: center;
  gap: var(--deck-s-5);
  padding: var(--deck-s-6) var(--deck-s-5) var(--deck-s-4);
  border-left: 1px solid var(--ui-border);
}

.col:first-child {
  padding-left: 0;
  border-left: 0;
}

.col:last-child {
  padding-right: 0;
}

.col-head {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  width: 100%;
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border);
}

.logo {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 4px;
  object-fit: contain;
}

.repo-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tri {
  display: block;
  width: 100%;
  max-width: 360px;
  height: auto;
  overflow: visible;
}

.grid-outer {
  fill: none;
  stroke: var(--ui-border-accented);
  stroke-width: 1.5;
}

.grid-mid {
  fill: none;
  stroke: var(--ui-border);
  stroke-width: 1;
  stroke-dasharray: 4 4;
}

.axis {
  stroke: var(--ui-border);
  stroke-width: 1;
}

.shape {
  fill: color-mix(in oklab, var(--tone) 24%, transparent);
  stroke: var(--tone);
  stroke-width: 3;
  stroke-linejoin: miter;
}

.shape[data-owner='neutral'] {
  fill: color-mix(in oklab, var(--ui-text-toned) 16%, transparent);
  stroke: var(--ui-text-toned);
}

.dot {
  fill: var(--ui-text-highlighted);
  stroke: var(--tone);
  stroke-width: 2;
}

.dot[data-owner='neutral'] {
  stroke: var(--ui-text-toned);
}

.v-label {
  fill: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  font-weight: 600;
}

.v-label[data-hot] {
  fill: var(--ui-text-highlighted);
}

.tier-row {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}
</style>
