<script setup lang="ts">
import { defineSlide } from '#imports'
import downloads from '../../../data/npm/sydney-downloads.json'

const number = new Intl.NumberFormat('en-AU')
const compact = new Intl.NumberFormat('en-AU', { notation: 'compact', maximumFractionDigits: 1 })

const projects = [
  {
    name: 'mdream',
    href: 'https://github.com/harlan-zw/mdream',
    mark: 'mdream.png',
    summary: 'HTML to Markdown for Cloudflare Browser Run',
    stars: 1033,
    downloads: downloads.repositories['harlan-zw/mdream'].mdream,
  },
  {
    name: 'skilld.dev',
    href: 'https://skilld.dev/',
    mark: 'skilld.svg',
    summary: 'Agent skill registry and CLI',
    stars: 333,
    downloads: downloads.repositories['skilld-dev/skilld'].skilld,
  },
  {
    name: 'RipIDE',
    href: 'https://github.com/harlan-zw/ripide',
    mark: 'ripide.svg',
    summary: 'Refactoring CLI for agents',
    stars: 115,
    downloads: downloads.repositories['harlan-zw/ripide'].ripide,
  },
  {
    name: 'Brundlefly',
    href: 'https://github.com/harlan-zw/brundlefly',
    mark: 'brundlefly.png',
    summary: 'Writing and vocabulary skills',
    stars: 7,
  },
]

defineSlide({
  title: 'Open source for AI agents',
  chapter: 'Why I built it',
  notes: `1:45 → 2:05

Point to mdream. Let people read the other three cards.

Say
I also maintain tools for agents. Cloudflare Browser Run uses mdream for Markdown conversion.

If asked
RipIDE refactors code and updates references. Brundlefly supplies the writing and vocabulary skills for this deck. The skilld ecosystem also includes Vue Ecosystem Skills and retriv. The factory runs as Harlan GitHub Agent. GitHub stars were checked on 19 November. npm data uses the same package window as the preceding slide.

Sources
https://github.com/cloudflare/workers-sdk/blob/bf7568a8ec3d447bc21c57f32a49de3d03dd18d8/packages/miniflare/src/plugins/browser-rendering/quick-actions/markdown.ts
https://github.com/harlan-zw/mdream
https://github.com/skilld-dev/skilld
https://github.com/harlan-zw/ripide
https://github.com/harlan-zw/brundlefly`,
})
</script>

<template>
  <DeckHeading size="md">
    Open source for AI agents
  </DeckHeading>
  <figure class="contributions">
    <SydneyFeedbackQr />
    <ul class="project-grid">
      <li v-for="project in projects" :key="project.name">
        <a :href="project.href" target="_blank" rel="noopener noreferrer" class="project">
          <img :src="`/sources/sydney/${project.mark}`" width="112" height="112" alt="">
          <div>
            <h2>{{ project.name }}</h2>
            <p class="project-summary">
              {{ project.summary }}
            </p>
            <dl class="project-stats">
              <div>
                <dt class="sr-only">
                  GitHub stars
                </dt>
                <dd>{{ number.format(project.stars) }} stars</dd>
              </div>
              <div v-if="project.downloads">
                <dt class="sr-only">
                  30-day npm downloads
                </dt>
                <dd>{{ compact.format(project.downloads) }} npm downloads</dd>
              </div>
            </dl>
          </div>
        </a>
      </li>
    </ul>
    <figcaption>
      GitHub stars on 19 Nov · npm downloads from 20 Oct to 18 Nov 2026
    </figcaption>
  </figure>
</template>

<style scoped>
.contributions { margin: 0; }
.project-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; padding: 0; margin: 0; list-style: none; }
.project {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  align-items: center;
  gap: 25px;
  min-height: 223px;
  padding: 26px;
  border: 1px solid var(--ui-border);
  border-radius: 14px;
  background: var(--ui-bg-elevated);
  text-decoration: none;
}
.project:hover h2 { text-decoration: underline; text-underline-offset: .2em; }
.project img { width: 112px; height: 112px; border-radius: 14px; object-fit: contain; }
.project h2 { color: var(--ui-text-highlighted); font-size: 39px; font-weight: 650; line-height: 1.15; }
.project-summary { margin-top: 11px; font-size: 29px; line-height: 1.3; }
.project-stats { display: flex; flex-wrap: wrap; column-gap: 19px; margin: 14px 0 0; color: var(--ui-text-toned); font: 23px var(--font-mono); }
.contributions figcaption { margin-top: 16px; color: var(--ui-text-toned); font-size: 23px; }
</style>
