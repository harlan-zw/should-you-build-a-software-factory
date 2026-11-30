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
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026. Kept for its visual.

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
  <SydneyFeedbackQr class="deck-fade" />
  <DeckHeading size="md">
    Open source for AI agents
  </DeckHeading>
  <figure class="relative m-0">
    <ul class="grid grid-cols-2 gap-7">
      <li v-for="(project, index) in projects" :key="project.name" class="deck-rise" :style="{ '--i': index }">
        <a :href="project.href" target="_blank" rel="noopener noreferrer" class="project deck-panel" :data-lead="index === 0 || undefined">
          <img :src="`/sources/sydney/${project.mark}`" width="120" height="120" alt="">
          <div class="min-w-0">
            <h2>{{ project.name }}</h2>
            <p class="deck-label mt-2">
              {{ project.summary }}
            </p>
            <dl class="mt-5 flex flex-wrap gap-3">
              <div class="deck-pill">
                <dt class="sr-only">
                  GitHub stars
                </dt>
                <dd><UIcon name="i-lucide-star" class="size-5 align-[-3px]" aria-hidden="true" /> {{ number.format(project.stars) }}</dd>
              </div>
              <div v-if="project.downloads" class="deck-pill">
                <dt class="sr-only">
                  npm downloads in 30 days
                </dt>
                <dd><UIcon name="i-lucide-download" class="size-5 align-[-3px]" aria-hidden="true" /> {{ compact.format(project.downloads) }} a month</dd>
              </div>
            </dl>
          </div>
        </a>
      </li>
    </ul>
    <figcaption class="deck-source mt-7">
      GitHub stars on 19 Nov · npm downloads 20 Oct to 18 Nov 2026
    </figcaption>
  </figure>
</template>

<style scoped>
.project {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  align-items: center;
  gap: 32px;
  min-height: 250px;
  padding: 34px 36px;
  text-decoration: none;
}

.project[data-lead] {
  border-color: color-mix(in oklab, var(--deck-factory) 50%, var(--ui-border));
}

.project img {
  width: 120px;
  height: 120px;
  border-radius: 24px;
  object-fit: contain;
}

.project h2 {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 650;
  line-height: 1.1;
}
</style>
