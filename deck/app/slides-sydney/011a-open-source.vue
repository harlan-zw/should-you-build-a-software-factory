<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import snapshot from '../../../data/npm/downloads-2026-11.json'

const click = useDeckClickCount()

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
  { name: 'Nuxt SEO Pro', logo: 'nuxt-seo-pro.png' },
  { name: 'gscdump', logo: 'gscdump.svg' },
  { name: 'Request Indexing', logo: 'request-indexing.svg' },
]

/**
 * The plan I pay for in each tool, US list price per month, checked 1 Dec 2026.
 * Claude and ChatGPT from their own pricing pages. Google hides the number on its
 * plans page, so Google AI Ultra 20x comes from third-party pricing guides.
 */
const plans = [
  { name: 'Claude Ultra', price: 200 },
  { name: 'ChatGPT Pro 200', price: 200 },
  { name: 'Google AI Ultra (Antigravity)', price: 199.99 },
]
const subscriptions = plans.reduce((total, plan) => total + plan.price, 0)
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

defineSlide({
  title: 'What I maintain',
  chapter: 'Why',
  clicks: 1,
  notes: `1:00 → 1:30

This is the name introduction. Read the two roles like a CV, deadpan. Click for the money, and let the empty API bar land.

Say
I'm Harlan Wilton. Open-source developer: no money. Unhead alone drew almost thirty million npm downloads in a month. Struggling SaaS founder: less money. All of these send work back to my GitHub queue.
[click] My Claude, ChatGPT and Antigravity plans come to about six hundred dollars a month. My budget for API prices is this. Flat plans only.

If asked
Nuxt SEO sums nine modules and excludes the bundle. npm counts repeat installs, CI, and shared dependencies.
The subscriptions row is the plan I pay for in each, US list price per month on 1 Dec 2026: Claude Ultra $200 and ChatGPT Pro 200 $200 from their pricing pages; Google AI Ultra 20x $199.99 from third-party pricing guides, since Google's plans page hides the number.
Every dollar figure later in the talk is the API list price of what the factory used, so you can compare jobs. What I actually pay is the flat plans.

Sources
https://registry.npmjs.org/-/v1/search?text=maintainer%3Aharlan_zw&size=250
https://github.com/harlan-zw/nuxt-seo/tree/main/packages/nuxt-seo`,
})
</script>

<template>
  <DeckHeading size="md">
    What I maintain
  </DeckHeading>
  <div class="who">
    <div class="profile deck-rise">
      <img src="/harlan.png" alt="" width="220" height="220" class="portrait">
      <p class="deck-card-title name">
        Harlan Wilton
      </p>
    </div>
    <div class="cv">
      <section class="deck-rise" :style="{ '--i': 1 }">
        <header class="role-row">
          <span class="role">Open-source developer</span>
          <span class="pay">no money</span>
        </header>
        <figure class="m-0 min-w-0">
          <ul class="chart">
            <li v-for="(row, index) in rows" :key="row.name" class="chart-row" :class="{ 'chart-other': !row.repo }">
              <a v-if="row.repo" :href="`https://github.com/${row.repo}`" target="_blank" rel="noopener noreferrer" class="project">
                <img :src="`/sources/sydney/${row.logo}`" width="40" height="40" alt="">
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
      </section>
      <section class="deck-rise" :style="{ '--i': 2 }">
        <header class="role-row">
          <span class="role">Struggling SaaS founder</span>
          <span class="pay">less money</span>
        </header>
        <ul class="sites" aria-label="Sites I run">
          <li v-for="site in sites" :key="site.name" class="site">
            <img :src="`/sources/sydney/${site.logo}`" width="40" height="40" alt="">
            {{ site.name }}
          </li>
        </ul>
      </section>
      <div class="ledger" :data-on="click >= 1 || undefined">
        <div class="budget">
          <span class="budget-label">Money spent on AI subscriptions</span>
          <DeckCellBar owner="human" :value="subscriptions" :max="subscriptions" :cells="24" :label="`AI subscriptions: ${dollars.format(subscriptions)} a month`" />
          <b class="deck-fig money">{{ dollars.format(subscriptions) }}<small>/mo</small></b>
        </div>
        <div class="budget">
          <span class="budget-label">Budget for API prices</span>
          <DeckCellBar owner="human" :value="0" :max="subscriptions" :cells="24" label="Budget for API prices: none" />
          <b class="deck-fig money">$0</b>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.who {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  align-items: start;
  gap: var(--deck-s-8);
}

.portrait {
  display: block;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  object-fit: cover;
}

.name {
  margin-top: var(--deck-s-4);
  white-space: nowrap;
}

.cv {
  display: grid;
  gap: var(--deck-s-6);
}

.role-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-6);
  margin-bottom: var(--deck-s-4);
  padding-bottom: var(--deck-s-3);
  border-bottom: 1px solid var(--ui-border);
}

.role {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.pay {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
  font-style: italic;
  white-space: nowrap;
}

.chart {
  display: grid;
  gap: var(--deck-s-3);
}

.chart-row {
  display: grid;
  grid-template-columns: 330px minmax(0, 1fr) 120px;
  align-items: center;
  gap: var(--deck-s-4);
}

/* Downloads are not the factory's work, so the bars carry no owner colour. */
.chart-row :deep(.cell-bar) {
  --cell-h: 18px;
  --cell-gap: 5px;
}

.chart-other :deep(.cell-bar) {
  opacity: 0.6;
}

.axis {
  margin-top: var(--deck-s-2);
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
  padding-left: calc(40px + var(--deck-s-3));
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-small);
  font-weight: 400;
  white-space: nowrap;
}

.project img {
  flex: 0 0 40px;
  object-fit: contain;
}

.figure {
  font-size: var(--deck-fs-lead);
  text-align: right;
}

.sites {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-6);
}

.site {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 620;
}

.site img {
  object-fit: contain;
}

/* The money arrives on the click. Its space is held, so nothing above moves. */
.ledger {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 200px;
  row-gap: var(--deck-s-4);
  opacity: 0;
  translate: 0 var(--deck-s-3);
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.ledger[data-on] {
  opacity: 1;
  translate: 0 0;
}

/* Both rows share the ledger's columns, so the bars line up on one scale. */
.budget {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  align-items: center;
  gap: var(--deck-s-5);
  --cell-h: 22px;
  --cell-gap: 5px;
}

.budget-label {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  white-space: nowrap;
}

/* The only amber on the slide: my money, and where it goes. */
.money {
  color: var(--deck-human);
  font-size: var(--deck-fs-card);
  text-align: right;
}

.money small {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-small);
}

@media (prefers-reduced-motion: reduce) {
  .ledger {
    transition: none;
  }
}
</style>
