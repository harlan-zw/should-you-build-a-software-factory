<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/npm/sydney-downloads.json'

const chartMax = 30_000_000
const ticks = [0, 10_000_000, 20_000_000, chartMax]
const formatDownloads = new Intl.NumberFormat('en-AU', { notation: 'compact', maximumFractionDigits: 1 })
const exactDownloads = new Intl.NumberFormat('en-AU')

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
  chapter: 'Why I built it',
  notes: `1:25 → 1:45

Point to Unhead, then the products below. Say one number.

Say
Unhead drew almost twenty-eight million npm downloads in a month. These projects all send work back to my GitHub queue.

If asked
Nuxt SEO sums nine modules and excludes the bundle. npm counts repeat installs, CI, and shared dependencies.

Sources
https://registry.npmjs.org/-/v1/search?text=maintainer%3Aharlan_zw&size=250
https://github.com/harlan-zw/nuxt-seo/tree/main/packages/nuxt-seo`,
})
</script>

<template>
  <DeckHeading size="md">
    What I maintain
  </DeckHeading>
  <div class="portfolio">
    <SydneyFeedbackQr />
    <div class="profile-and-chart">
      <div class="profile">
        <div class="portrait">
          <img src="/harlan.png" alt="" width="256" height="256">
        </div>
        <p class="mt-8 text-[46px] font-semibold leading-tight">
          Harlan Wilton
        </p>
      </div>
      <figure class="download-chart">
        <figcaption class="chart-caption">
          <span>30-day npm downloads</span>
          <span>20 Oct to 18 Nov 2026</span>
        </figcaption>
        <ul class="chart-rows">
          <li v-for="row in rows" :key="row.name" class="chart-row" :class="{ 'chart-total': !row.repo }">
            <a v-if="row.repo" :href="`https://github.com/${row.repo}`" target="_blank" rel="noopener noreferrer" class="project">
              <img :src="`/sources/sydney/${row.logo}`" width="48" height="48" alt="">
              <span>{{ row.name }}</span>
            </a>
            <span v-else class="project other-packages">
              {{ row.packageCount }} more packages
            </span>
            <div class="bar-track" aria-hidden="true">
              <span class="bar" :style="{ width: `${row.downloads / chartMax * 100}%` }" />
            </div>
            <span class="value" :title="`${exactDownloads.format(row.downloads)} downloads across ${row.packageCount} npm ${row.packageCount === 1 ? 'package' : 'packages'}`">
              {{ formatDownloads.format(row.downloads) }}
            </span>
          </li>
        </ul>
        <div class="chart-row chart-axis" aria-hidden="true">
          <span />
          <div class="flex justify-between">
            <span v-for="tick in ticks" :key="tick">{{ formatDownloads.format(tick) }}</span>
          </div>
        </div>
      </figure>
    </div>
    <section class="site-section" aria-label="Sites I run">
      <ul class="site-list">
        <li v-for="site in sites" :key="site.domain">
          <a :href="`https://${site.domain}`" target="_blank" rel="noopener noreferrer" class="site-link">
            <img :src="`/sources/sydney/${site.logo}`" width="48" height="48" alt="">
            <span>
              <strong>{{ site.name }}</strong>
              <span class="site-domain">{{ site.domain }}</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.portfolio { display: grid; gap: 48px; }
.profile-and-chart { display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: 104px; align-items: center; }
.portrait { width: 256px; }
.portrait img { display: block; width: 256px; height: 256px; border-radius: 50%; object-fit: cover; }
.download-chart { margin: 0; min-width: 0; }
.chart-caption { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; margin-bottom: 18px; color: var(--ui-text-toned); font-size: 29px; }
.chart-caption span + span { font-size: 24px; }
.chart-row { display: grid; grid-template-columns: 325px minmax(0, 1fr) 112px; gap: 22px; align-items: center; }
.chart-rows { display: grid; gap: 12px; padding: 0; margin: 0; list-style: none; }
.project { display: flex; align-items: center; gap: 16px; color: var(--ui-text-highlighted); font-size: 31px; font-weight: 620; text-decoration: none; }
.project:hover:is(a), .site-link:hover strong { text-decoration: underline; text-underline-offset: .2em; }
.project img { flex: 0 0 48px; object-fit: contain; }
.other-packages { padding-left: 48px; font-size: 29px; white-space: nowrap; }
.bar-track { height: 24px; background: var(--ui-bg-elevated); }
.bar { display: block; height: 100%; background: var(--ui-color-primary-300); }
.chart-total { padding-top: 10px; border-top: 1px solid var(--ui-border); }
.chart-total .bar { background: var(--ui-color-primary-500); }
.value { color: var(--ui-text-highlighted); font-family: var(--font-mono); font-size: 33px; text-align: right; }
.chart-axis { margin-top: 10px; color: var(--ui-text-toned); font-family: var(--font-mono); font-size: 20px; }
.site-section { padding-top: 27px; border-top: 1px solid var(--ui-border); }
.site-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; padding: 0; margin: 0; list-style: none; }
.site-link { display: flex; align-items: center; gap: 16px; text-decoration: none; }
.site-link img { flex: 0 0 48px; object-fit: contain; color-scheme: dark; }
.site-link strong { display: block; color: var(--ui-text-highlighted); font-size: 29px; font-weight: 620; line-height: 1.25; }
.site-domain { display: block; margin-top: 3px; color: var(--ui-text-toned); font-size: 23px; line-height: 1.25; }
</style>
