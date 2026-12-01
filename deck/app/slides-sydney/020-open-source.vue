<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/npm/downloads-2026-11-30.json'

const chartMax = 30_000_000
const ticks = [0, 10_000_000, 20_000_000, chartMax]
const formatDownloads = new Intl.NumberFormat('en-AU', { notation: 'compact', maximumFractionDigits: 1 })
const exactDownloads = new Intl.NumberFormat('en-AU')
const rangeDate = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const range = `${rangeDate.format(new Date(snapshot.from))} to ${rangeDate.format(new Date(snapshot.to))} ${snapshot.to.slice(0, 4)}`

const repositories: Record<string, Record<string, number>> = snapshot.repositories
const downloadsByPackage = new Map(Object.values(repositories).flatMap(packages => Object.entries(packages)))
const featuredPackages = new Set(snapshot.projects.flatMap(project => project.packages))
const featuredRepoLinks = new Set(snapshot.projects.map(project => project.repo))
const otherPackageCounts = Object.entries(repositories)
  .filter(([repo, packages]) => !featuredRepoLinks.has(repo) && !Object.keys(packages).some(pkg => featuredPackages.has(pkg)))
  .flatMap(([, packages]) => Object.entries(packages).filter(([pkg]) => !pkg.startsWith('@unhead/')).map(([, count]) => count))

function sumDownloads(counts: number[]) {
  return counts.reduce((total, count) => total + count, 0)
}

const rows = [
  ...snapshot.projects.map((project) => {
    const counts = project.packages.map(pkg => downloadsByPackage.get(pkg)!)
    return { ...project, downloads: sumDownloads(counts), packageCount: counts.length }
  }).sort((a, b) => b.downloads - a.downloads),
  {
    name: 'Other packages',
    repo: '',
    logo: '',
    downloads: sumDownloads(otherPackageCounts),
    packageCount: otherPackageCounts.length,
  },
]

const sites = [
  { name: 'Nuxt SEO Pro', domain: 'nuxtseo.com/pro', logo: 'nuxt-seo-pro.png' },
  { name: 'gscdump', domain: 'gscdump.com', logo: 'gscdump.svg' },
  { name: 'Request Indexing', domain: 'requestindexing.com', logo: 'request-indexing.svg' },
]

defineSlide({
  title: 'What I maintain',
  chapter: 'Out of credits',
  notes: `2:40 → 3:00

The room console QR stays in the corner for latecomers. Point to Unhead, then the products below. Say one number.

Say
Unhead drew almost thirty million npm downloads in a month. These projects all send work back to my GitHub queue.

If asked
Nuxt SEO sums nine modules and excludes the bundle. npm counts repeat installs, CI, and shared dependencies.

Sources
https://registry.npmjs.org/-/v1/search?text=maintainer%3Aharlan_zw&size=250
https://github.com/harlan-zw/nuxt-seo/tree/main/packages/nuxt-seo`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="md">
    What I maintain
  </DeckHeading>
  <div class="portfolio">
    <div class="profile-and-chart">
      <div class="profile deck-rise">
        <img src="/harlan.png" alt="" width="240" height="240" class="portrait">
        <p class="deck-card-title name">
          Harlan Wilton
        </p>
        <p class="deck-label">
          Nuxt core team
        </p>
      </div>
      <figure class="m-0 min-w-0 deck-rise" :style="{ '--i': 1 }">
        <figcaption class="caption">
          <span class="deck-eyebrow">npm downloads in 30 days</span>
          <span class="deck-source">{{ range }}</span>
        </figcaption>
        <ul class="chart">
          <li v-for="(row, index) in rows" :key="row.name" class="chart-row" :class="{ 'chart-other': !row.repo }">
            <a v-if="row.repo" :href="`https://github.com/${row.repo}`" target="_blank" rel="noopener noreferrer" class="project">
              <img :src="`/sources/sydney/${row.logo}`" width="48" height="48" alt="">
              <span>{{ row.name }}</span>
            </a>
            <span v-else class="project project-other">
              {{ row.packageCount }} more packages
            </span>
            <DeckCellBar
              class="deck-grow"
              :style="{ '--i': index }"
              owner="neutral"
              :value="row.downloads"
              :max="chartMax"
              :cells="30"
              :label="`${formatDownloads.format(row.downloads)} npm downloads`"
            />
            <span class="deck-fig figure" :title="`${exactDownloads.format(row.downloads)} downloads across ${row.packageCount} npm ${row.packageCount === 1 ? 'package' : 'packages'}`">
              {{ formatDownloads.format(row.downloads) }}
            </span>
          </li>
        </ul>
        <div class="chart-row axis" aria-hidden="true">
          <span />
          <div class="deck-axis flex justify-between">
            <span v-for="tick in ticks" :key="tick">{{ formatDownloads.format(tick) }}</span>
          </div>
        </div>
      </figure>
    </div>
    <ul class="sites deck-rise" :style="{ '--i': 3 }" aria-label="Sites I run">
      <li v-for="site in sites" :key="site.domain">
        <a :href="`https://${site.domain}`" target="_blank" rel="noopener noreferrer" class="site deck-panel">
          <img :src="`/sources/sydney/${site.logo}`" width="52" height="52" alt="">
          <span>
            <strong>{{ site.name }}</strong>
            <span class="deck-source block">{{ site.domain }}</span>
          </span>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.portfolio {
  position: relative;
  display: grid;
  gap: var(--deck-s-7);
}

.profile-and-chart {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-8);
}

.portrait {
  display: block;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  object-fit: cover;
}

.name {
  margin-top: var(--deck-s-5);
}

.caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--deck-s-4);
}

.chart {
  display: grid;
  gap: var(--deck-s-4);
}

.chart-row {
  display: grid;
  grid-template-columns: 380px minmax(0, 1fr) 140px;
  align-items: center;
  gap: var(--deck-s-4);
}

/* Downloads are not the factory's work, so the bars carry no owner colour. */
.chart-row :deep(.cell-bar) {
  --cell-h: 20px;
  --cell-gap: 5px;
}

.chart-other {
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.chart-other :deep(.cell-bar) {
  opacity: 0.6;
}

.axis {
  margin-top: var(--deck-s-3);
}

.project {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 620;
  text-decoration: none;
}

.project-other {
  padding-left: calc(48px + var(--deck-s-3));
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-small);
  font-weight: 400;
  white-space: nowrap;
}

.project img {
  flex: 0 0 48px;
  object-fit: contain;
}

.figure {
  font-size: var(--deck-fs-lead);
  text-align: right;
}

.sites {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-4);
}

.site {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  padding: var(--deck-s-4) var(--deck-s-5);
  text-decoration: none;
}

.site img {
  flex: 0 0 52px;
  object-fit: contain;
}

.site strong {
  display: block;
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  line-height: 1.2;
}
</style>
