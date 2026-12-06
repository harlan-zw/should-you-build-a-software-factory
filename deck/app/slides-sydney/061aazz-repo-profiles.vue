<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Four starter presets on the exact (speed, mustWork, budget) simplex summing to 100
 * (higher budget = more frugal). Visual scale maps 0..70 onto 0.18..0.98 so each triangle's
 * geometry reads cleanly at a glance while preserving exact relative proportions.
 */
interface RepoProfile {
  name: string
  logo: string
  label: 'strict' | 'balanced' | 'frugal' | 'rapid'
  tone: 'strict' | 'balanced' | 'frugal' | 'rapid'
  /** Exact spec simplex weights summing to 100. */
  speed: number
  mustWork: number
  budget: number
}

const repos: RepoProfile[] = [
  { name: 'unjs/unhead', logo: 'unhead.svg', label: 'strict', tone: 'strict', speed: 15, mustWork: 70, budget: 15 },
  { name: 'gscdump.com', logo: 'gscdump.svg', label: 'balanced', tone: 'balanced', speed: 40, mustWork: 45, budget: 15 },
  { name: 'mdream', logo: 'mdream.png', label: 'frugal', tone: 'frugal', speed: 15, mustWork: 35, budget: 50 },
  { name: 'unlighthouse.dev', logo: 'unlighthouse.png', label: 'rapid', tone: 'rapid', speed: 55, mustWork: 10, budget: 35 },
]

const cx = 170
const cy = 166
const radius = 100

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
      class="card deck-panel deck-rise"
      :style="{ '--i': index * 0.18 }"
    >
      <header class="card-head">
        <img :src="`/sources/sydney/${repo.logo}`" alt="" width="36" height="36" class="logo">
        <strong class="repo-name">{{ repo.name }}</strong>
      </header>

      <svg class="tri" viewBox="0 0 340 286" width="340" height="286" role="img" :aria-label="`${repo.name} (${repo.label}): Ship speed ${repo.speed}, Must work ${repo.mustWork}, Budget ${repo.budget}`">
        <polygon :points="outerPts" class="grid-outer" />
        <polygon :points="midPts" class="grid-mid" />
        <line :x1="cx" :y1="cy" :x2="speedTip[0]" :y2="speedTip[1]" class="axis" />
        <line :x1="cx" :y1="cy" :x2="mustWorkTip[0]" :y2="mustWorkTip[1]" class="axis" />
        <line :x1="cx" :y1="cy" :x2="budgetTip[0]" :y2="budgetTip[1]" class="axis" />

        <polygon :points="repo.poly" class="shape" :data-tone="repo.tone" />
        <rect
          v-for="(pt, idx) in repo.pts"
          :key="idx"
          :x="pt[0] - 4"
          :y="pt[1] - 4"
          width="8"
          height="8"
          class="dot"
          :data-tone="repo.tone"
        />

        <text :x="cx" y="40" text-anchor="middle" class="v-label" :data-hot="repo.speed >= 40 || undefined">Ship speed</text>
        <text x="64" y="254" text-anchor="middle" class="v-label" :data-hot="repo.mustWork >= 45 || undefined">Must work</text>
        <text x="276" y="254" text-anchor="middle" class="v-label" :data-hot="repo.budget >= 35 || undefined">Budget</text>
      </svg>

      <footer class="tier-row">
        <span class="tier-badge" :data-tone="repo.tone">{{ repo.label }}</span>
      </footer>
    </li>
  </ol>
</template>

<style scoped>
.profiles {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-5);
  width: 100%;
  margin-top: var(--deck-s-6);
}

.card {
  display: grid;
  grid-template-rows: auto 1fr auto;
  justify-items: center;
  gap: var(--deck-s-4);
  padding: var(--deck-s-5);
}

.card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border);
}

.logo {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: contain;
}

.repo-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 26px;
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
  max-width: 340px;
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
  fill: color-mix(in oklab, var(--deck-factory) 26%, transparent);
  stroke: var(--deck-factory);
  stroke-width: 3;
  stroke-linejoin: round;
}

.shape[data-tone='rapid'] {
  fill: color-mix(in oklab, var(--deck-human) 22%, transparent);
  stroke: var(--deck-human);
}

.shape[data-tone='frugal'] {
  fill: color-mix(in oklab, var(--deck-pass) 20%, transparent);
  stroke: var(--deck-pass);
}

.dot {
  fill: var(--ui-text-highlighted);
  stroke: var(--deck-factory);
  stroke-width: 2;
}

.dot[data-tone='rapid'] {
  stroke: var(--deck-human);
}

.dot[data-tone='frugal'] {
  stroke: var(--deck-pass);
}

.v-label {
  fill: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 18px;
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
  font-family: var(--font-mono);
}

.tier-badge {
  padding: 6px 18px;
  border: 1.5px solid color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
  border-radius: var(--deck-radius-chip);
  background: color-mix(in oklab, var(--deck-factory) 14%, var(--ui-bg));
  color: var(--ui-text-highlighted);
  font-size: 21px;
  font-weight: 700;
}

.tier-badge[data-tone='balanced'] {
  border-color: var(--ui-border-accented);
  background: var(--ui-bg);
}

.tier-badge[data-tone='frugal'] {
  border-color: color-mix(in oklab, var(--deck-pass) 55%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-pass) 12%, var(--ui-bg));
  color: var(--deck-pass);
}

.tier-badge[data-tone='rapid'] {
  border-color: color-mix(in oklab, var(--deck-human) 60%, var(--ui-border));
  background: color-mix(in oklab, var(--deck-human) 14%, var(--ui-bg));
  color: var(--deck-human);
}
</style>
