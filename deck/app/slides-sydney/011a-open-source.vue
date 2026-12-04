<script setup lang="ts">
import { defineSlide } from '#imports'

const openSource = [
  { name: 'Nuxt', logo: 'nuxt.svg', href: 'https://github.com/nuxt/nuxt' },
  { name: 'Unhead', logo: 'unhead.svg', href: 'https://github.com/unjs/unhead' },
  { name: 'Nuxt SEO', logo: 'nuxt-seo.png', href: 'https://github.com/harlan-zw/nuxt-seo' },
  { name: 'Unlighthouse', logo: 'unlighthouse.png', href: 'https://github.com/harlan-zw/unlighthouse' },
  { name: 'mdream', logo: 'mdream.png', href: 'https://github.com/harlan-zw/mdream' },
  { name: 'skilld.dev', logo: 'skilld.svg', href: 'https://skilld.dev/' },
  { name: 'RipIDE', logo: 'ripide.svg', href: 'https://github.com/harlan-zw/ripide' },
  { name: 'Brundlefly', logo: 'brundlefly.png', href: 'https://github.com/harlan-zw/brundlefly' },
]

const sites = [
  { name: 'Nuxt SEO Pro', logo: 'nuxt-seo-pro.png' },
  { name: 'gscdump', logo: 'gscdump.svg' },
  { name: 'Request Indexing', logo: 'request-indexing.svg' },
]

defineSlide({
  title: 'What I maintain',
  chapter: 'Why',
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
          <span class="role">Open-source</span>
        </header>
        <ul class="projects" aria-label="Open-source projects I maintain">
          <li v-for="project in openSource" :key="project.name">
            <a :href="project.href" target="_blank" rel="noopener noreferrer" class="project deck-panel">
              <img :src="`/sources/sydney/${project.logo}`" width="44" height="44" alt="">
              <span>{{ project.name }}</span>
            </a>
          </li>
        </ul>
      </section>
      <section class="deck-rise" :style="{ '--i': 2 }">
        <header class="role-row">
          <span class="role">Solo SaaS</span>
        </header>
        <ul class="sites" aria-label="Solo SaaS sites I run">
          <li v-for="site in sites" :key="site.name" class="site deck-panel">
            <img :src="`/sources/sydney/${site.logo}`" width="44" height="44" alt="">
            <span>{{ site.name }}</span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.who {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  align-items: start;
  gap: var(--deck-s-8);
  margin-top: var(--deck-s-5);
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
  gap: var(--deck-s-7);
}

.role-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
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

.projects {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-4);
}

.sites {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-4);
}

.project,
.site {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  min-height: 88px;
  padding: var(--deck-s-4);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 27px;
  font-weight: 620;
  line-height: 1.15;
  text-decoration: none;
  white-space: nowrap;
}

.project img,
.site img {
  flex: 0 0 40px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  object-fit: contain;
}
</style>
