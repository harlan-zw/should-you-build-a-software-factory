<script setup lang="ts">
import { defineSlide } from '#imports'

/** The same three products as "What I maintain", now billed as a career choice. */
const sites = [
  { name: 'Nuxt SEO Pro', logo: 'nuxt-seo-pro.png' },
  { name: 'gscdump', logo: 'gscdump.svg' },
  { name: 'Request Indexing', logo: 'request-indexing.svg' },
]

defineSlide({
  title: 'I refuse to pay API prices',
  layout: 'hero',
  chapter: 'Why',
  notes: `2:30 → 2:45

Read the two rows like a CV, deadpan. Let the empty budget bar land, then the line.

Say
Quick reminder of who you're listening to. Open-source developer: no money. Struggling SaaS founder: less money. So my budget for API prices is this. I refuse to pay API prices. Flat plans only. [your line: which plans you pay for]

If asked
Every dollar figure later in the talk is the API list price of what the factory used, so you can compare jobs. What I actually pay is the flat plans.`,
})
</script>

<template>
  <div class="money">
    <div class="profile deck-rise">
      <img src="/harlan.png" alt="" width="200" height="200" class="portrait">
      <p class="deck-card-title name">
        Harlan Wilton
      </p>
    </div>
    <div class="cv">
      <dl class="rows">
        <div class="row deck-rise" :style="{ '--i': 1 }">
          <dt>
            <span class="role">Open-source developer</span>
            <span class="logos">
              <img src="/sources/sydney/unhead.svg" width="40" height="40" alt="">
              <img src="/sources/sydney/nuxt-seo.png" width="40" height="40" alt="">
            </span>
          </dt>
          <dd>no money</dd>
        </div>
        <div class="row deck-rise" :style="{ '--i': 2 }">
          <dt>
            <span class="role">Struggling SaaS founder</span>
            <span class="logos">
              <img v-for="site in sites" :key="site.name" :src="`/sources/sydney/${site.logo}`" width="40" height="40" :alt="site.name">
            </span>
          </dt>
          <dd>less money</dd>
        </div>
      </dl>
      <div class="budget deck-rise" :style="{ '--i': 3 }">
        <span class="budget-label">Budget for API prices</span>
        <DeckCellBar owner="human" :value="0" :max="1" :cells="24" label="Budget for API prices: none" />
        <b class="deck-fig zero">$0</b>
      </div>
      <p class="line deck-rise" :style="{ '--i': 4 }">
        I refuse to pay API prices.
        <span class="sub">Flat plans only.</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.money {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-8);
}

.portrait {
  display: block;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
}

.name {
  white-space: nowrap;
  margin-top: var(--deck-s-4);
}

.cv {
  display: grid;
  gap: var(--deck-s-7);
}

.rows {
  display: grid;
  gap: var(--deck-s-5);
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: var(--deck-s-6);
  padding-bottom: var(--deck-s-5);
  border-bottom: 1px solid var(--ui-border);
}

.row dt {
  display: flex;
  align-items: center;
  gap: var(--deck-s-5);
}

.role {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

.logos {
  display: flex;
  gap: var(--deck-s-3);
}

.logos img {
  object-fit: contain;
}

.row dd {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
  font-style: italic;
  white-space: nowrap;
}

.budget {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-5);
  --cell-h: 24px;
  --cell-gap: 5px;
}

.budget-label {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
  white-space: nowrap;
}

/* The only amber on the slide: my budget, and it is empty. */
.zero {
  color: var(--deck-human);
  font-size: var(--deck-fs-card);
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
}

.sub {
  display: block;
  margin-top: var(--deck-s-3);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-heading);
}
</style>
