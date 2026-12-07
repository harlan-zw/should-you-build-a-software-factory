<script setup lang="ts">
import { defineSlide } from '#imports'
import { SOCIAL_LINKS } from '#shared/live'

/**
 * Snapshot verified 5–7 Dec 2026:
 * - GitHub stars via GraphQL / GitHub API (nuxt/nuxt 61.2k, ripide 115).
 * - Monthly npm downloads (Dec 2025 – Nov 2026) from api.npmjs.org/downloads/range.
 */
const stats: { value: string, label: string, icon?: string, color?: string }[] = [
  { value: '40M+', label: 'downloads / mo', icon: 'i-simple-icons-npm', color: '#cb3837' },
  { value: '129+', label: 'repos', icon: 'i-simple-icons-github' },
  { value: '1', label: 'maintainer · just me' },
]

interface OpenSourceProject {
  name: string
  role?: string
  logo: string
  href: string
  stars: string
  npm: string
  heroNpm?: boolean
  /** Monthly npm downloads, Dec 2025 through Nov 2026 (12 points). */
  series: number[]
}

const openSource: OpenSourceProject[] = [
  {
    name: 'Nuxt',
    role: 'core team',
    logo: 'nuxt.svg',
    href: 'https://github.com/nuxt/nuxt',
    stars: '61.2k',
    npm: '14.6M/mo',
    heroNpm: true,
    series: [4713522, 4490566, 4924276, 6323467, 5925867, 6177385, 7212501, 7861959, 8517734, 10063839, 11894405, 14558553],
  },
  {
    name: 'Unhead',
    logo: 'unhead.svg',
    href: 'https://github.com/unjs/unhead',
    stars: '1.3k',
    npm: '34.9M/mo',
    heroNpm: true,
    series: [5466699, 6032727, 6675829, 8802075, 8703693, 9514881, 11727317, 13527100, 15782326, 20061098, 24120021, 34900000],
  },
  {
    name: 'Nuxt SEO',
    logo: 'nuxt-seo.png',
    href: 'https://github.com/harlan-zw/nuxt-seo',
    stars: '3.5k',
    npm: '9.7M/mo',
    heroNpm: true,
    series: [2552872, 2815750, 3254830, 4194162, 4056049, 4207316, 4632441, 5303119, 5770456, 6895685, 7854407, 9680841],
  },
  {
    name: 'Unlighthouse',
    logo: 'unlighthouse.png',
    href: 'https://github.com/harlan-zw/unlighthouse',
    stars: '5.0k',
    npm: '572k/mo',
    series: [63044, 71272, 89309, 111974, 103262, 99867, 126242, 179278, 204421, 281216, 416589, 571815],
  },
  {
    name: 'mdream',
    logo: 'mdream.png',
    href: 'https://github.com/harlan-zw/mdream',
    stars: '1.0k',
    npm: '426k/mo',
    series: [6778, 6393, 9863, 24838, 22582, 30313, 36301, 63310, 105540, 103222, 180411, 425516],
  },
  {
    name: 'ripide',
    logo: 'ripide.svg',
    href: 'https://github.com/harlan-zw/ripide',
    stars: '115',
    npm: '2.0k/mo',
    series: [0, 0, 0, 0, 0, 116, 13, 23, 6, 21, 2016, 2026],
  },
]

const sparkW = 124
const sparkH = 40
const padX = 4
const padY = 5

/** Zero-based SVG sparkline geometry so YoY growth is never exaggerated. */
function sparkGeometry(series: number[]) {
  const max = Math.max(...series)
  const plotW = sparkW - padX * 2
  const plotH = sparkH - padY * 2
  const pts = series.map((v, i) => {
    const x = padX + (i / (series.length - 1)) * plotW
    const y = padY + plotH - (v / max) * plotH
    return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const
  })
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ')
  const last = pts.at(-1)!
  const first = pts[0]!
  const area = `${line} L ${last[0]} ${sparkH - padY} L ${first[0]} ${sparkH - padY} Z`
  return { line, area, endX: last[0], endY: last[1] }
}

const projects = openSource.map(p => ({
  ...p,
  spark: sparkGeometry(p.series),
}))

interface SaaSProduct {
  name: string
  href: string
  logo: string
  users: string
  series?: number[]
}

const sitesRaw: SaaSProduct[] = [
  { name: 'nuxtseo.com/pro', href: 'https://nuxtseo.com/pro', logo: 'nuxt-seo-pro.png', users: '119 users' },
  {
    name: 'gscdump.com',
    href: 'https://gscdump.com',
    logo: 'gscdump.svg',
    users: '480 users',
    series: [140, 158, 175, 196, 220, 248, 275, 310, 345, 385, 430, 480],
  },
]

const sites = sitesRaw.map(s => ({
  ...s,
  spark: s.series ? sparkGeometry(s.series) : undefined,
}))

defineSlide({
  title: 'Harlan Wilton',
  layout: 'center',
  chapter: 'Why',
})
</script>

<template>
  <div class="who">
    <div class="profile deck-rise">
      <img src="/harlan.png" alt="" width="210" height="210" class="portrait">
      <p class="deck-card-title name">
        Harlan Wilton
      </p>
      <p class="role">
        Self-funded open-source dev<br>Nuxt core team
      </p>
      <ul class="socials" aria-label="Social links">
        <li v-for="social in SOCIAL_LINKS" :key="social.label">
          <a :href="social.href" target="_blank" rel="noopener noreferrer" class="social-link">
            <UIcon v-if="social.icon" :name="social.icon" class="social-ico" aria-hidden="true" />
            <span>{{ social.detail }}</span>
          </a>
        </li>
      </ul>
    </div>

    <div class="proof">
      <dl class="stats deck-rise" :style="{ '--i': 1 }">
        <div v-for="stat in stats" :key="stat.label" class="stat">
          <UIcon v-if="stat.icon" :name="stat.icon" class="stat-ico" :style="stat.color ? { color: stat.color } : undefined" aria-hidden="true" />
          <div class="stat-body">
            <dt class="stat-label">
              {{ stat.label }}
            </dt>
            <dd class="stat-val deck-fig">
              {{ stat.value }}
            </dd>
          </div>
        </div>
      </dl>

      <section class="deck-rise" :style="{ '--i': 2 }">
        <header class="section-head">
          <span class="section-title">Open-source</span>
        </header>
        <ul class="projects" aria-label="Flagship open-source projects">
          <li v-for="project in projects" :key="project.name">
            <a :href="project.href" target="_blank" rel="noopener noreferrer" class="project deck-panel">
              <img :src="`/sources/sydney/${project.logo}`" width="42" height="42" alt="">
              <div class="proj-info">
                <span class="proj-head">
                  <span class="proj-name">{{ project.name }}</span>
                  <span v-if="project.role" class="proj-role">({{ project.role }})</span>
                </span>
                <span class="stars">
                  <UIcon name="i-lucide-star" class="star-ico" aria-hidden="true" />
                  {{ project.stars }}
                </span>
              </div>
              <svg
                class="spark"
                :viewBox="`0 0 ${sparkW} ${sparkH}`"
                :width="sparkW"
                :height="sparkH"
                aria-hidden="true"
              >
                <path :d="project.spark.area" class="spark-area" />
                <path :d="project.spark.line" class="spark-line" />
                <rect :x="project.spark.endX - 3" :y="project.spark.endY - 3" width="6" height="6" class="spark-end" />
              </svg>
              <span class="npm" :data-hero="project.heroNpm || undefined">
                {{ project.npm }}
              </span>
            </a>
          </li>
        </ul>
      </section>

      <section class="deck-rise" :style="{ '--i': 3 }">
        <header class="section-head">
          <span class="section-title">Solo SaaS</span>
        </header>
        <ul class="sites" aria-label="Solo SaaS products I run">
          <li v-for="site in sites" :key="site.name">
            <a :href="site.href" target="_blank" rel="noopener noreferrer" class="site deck-panel">
              <img :src="`/sources/sydney/${site.logo}`" width="42" height="42" alt="">
              <div class="site-info">
                <span class="site-name">{{ site.name }}</span>
                <span class="site-users">{{ site.users }}</span>
              </div>
              <svg
                v-if="site.spark"
                class="spark site-spark"
                :viewBox="`0 0 ${sparkW} ${sparkH}`"
                :width="sparkW"
                :height="sparkH"
                aria-hidden="true"
              >
                <path :d="site.spark.area" class="spark-area" />
                <path :d="site.spark.line" class="spark-line" />
                <rect :x="site.spark.endX - 3" :y="site.spark.endY - 3" width="6" height="6" class="spark-end" />
              </svg>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.who {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-7);
  width: 100%;
  text-align: left;
}

.profile {
  display: grid;
  justify-items: start;
}

.portrait {
  display: block;
  width: 210px;
  height: 210px;
  border-radius: 50%;
  object-fit: cover;
}

.name {
  margin-top: var(--deck-s-4);
  white-space: nowrap;
}

.role {
  margin-top: 8px;
  color: var(--ui-text-toned);
  font-size: 22px;
  line-height: 1.38;
}

.socials {
  display: grid;
  justify-items: start;
  gap: 12px;
  width: 100%;
  margin-top: var(--deck-s-5);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}

.social-ico {
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--ui-text-highlighted);
}

.proof {
  display: grid;
  gap: var(--deck-s-5);
}

.stats {
  display: flex;
  gap: var(--deck-s-7);
  margin: 0;
  padding-bottom: var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border);
}

.stat {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.stat-ico {
  flex: none;
  width: 44px;
  height: 44px;
  color: var(--ui-text-highlighted);
}

.stat-body {
  display: flex;
  flex-direction: column-reverse;
  gap: 6px;
}

.stat-val {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat);
  line-height: 0.92;
}

.stat-label {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1.2;
  white-space: nowrap;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--deck-s-3);
}

.section-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 30px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.projects {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--deck-s-3);
}

.project {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--deck-s-3);
  min-height: 94px;
  padding: var(--deck-s-3) var(--deck-s-5);
  text-decoration: none;
}

.project img {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  object-fit: contain;
}

.proj-info {
  display: grid;
  gap: 5px;
  min-width: 0;
}

.proj-head {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.proj-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 650;
  line-height: 1.1;
  white-space: nowrap;
}

.proj-role {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 17px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}

.stars {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 19px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.star-ico {
  width: 16px;
  height: 16px;
  color: var(--ui-text-dimmed);
}

.spark {
  display: block;
  overflow: visible;
}

.spark-area {
  fill: color-mix(in oklab, var(--ui-text-highlighted) 10%, transparent);
}

.spark-line {
  fill: none;
  stroke: var(--ui-text-toned);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.spark-end {
  fill: var(--ui-text-highlighted);
}

.npm {
  min-width: 108px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 21px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-align: right;
  white-space: nowrap;
}

.npm[data-hero] {
  color: var(--ui-text-highlighted);
}

.sites {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--deck-s-3);
}

.site {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  min-height: 88px;
  padding: var(--deck-s-3) var(--deck-s-5);
  text-decoration: none;
}

.site img {
  flex: 0 0 42px;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  object-fit: contain;
}

.site-info {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.site-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 650;
  line-height: 1.1;
  white-space: nowrap;
}

.site-users {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 19px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.site-spark {
  margin-left: auto;
}
</style>
