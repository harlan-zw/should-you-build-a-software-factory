<script setup lang="ts">
import type { DeckGlyphName } from '~/components/DeckGlyph.vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

const humanWork: { label: string, glyph: DeckGlyphName }[] = [
  { label: 'Features', glyph: 'features' },
  { label: 'Architecture', glyph: 'architecture' },
  { label: 'Decisions', glyph: 'decisions' },
]
const factoryWork: { label: string, glyph: DeckGlyphName }[] = [
  { label: 'Triage', glyph: 'triage' },
  { label: 'CI & conflicts', glyph: 'ci' },
  { label: 'Automations', glyph: 'automations' },
]

defineSlide({
  title: 'So I went multi-threaded.',
  layout: 'hero',
  chapter: 'Why',
  clicks: 1,
})
</script>

<template>
  <DeckAtmosphere palette="dawn" edge="left" intensity="subtle" />
  <DeckAtmosphere palette="dusk" edge="right" intensity="ambient" :active="click >= 1" />
  <div class="intro">
    <p class="line deck-rise">
      So I went <em data-owner="human">multi-threaded</em>.
    </p>
    <div class="faces">
      <figure class="face deck-rise" data-owner="human" :style="{ '--i': 1 }">
        <img src="/harlan.png" alt="" width="200" height="200">
        <figcaption class="caption">
          <span>Harlan Wilton</span>
          <DeckChip owner="human" mono size="meta">
            Main thread
          </DeckChip>
        </figcaption>
        <ul class="lane" aria-label="Main thread work">
          <li v-for="item in humanWork" :key="item.label">
            <DeckGlyph :name="item.glyph" owner="human" :size="26" class="lane-glyph" />
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </figure>
      <div class="become" :data-on="click >= 1 || undefined" :aria-hidden="click < 1">
        <span class="parallel" aria-label="running in parallel with">
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </span>
        <figure class="face" data-owner="factory">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="200" height="200">
          <figcaption class="caption">
            <span>Harlan Agent</span>
            <DeckChip owner="factory" mono size="meta">
              Background
            </DeckChip>
          </figcaption>
          <ul class="lane" aria-label="Background thread work">
            <li v-for="item in factoryWork" :key="item.label">
              <DeckGlyph :name="item.glyph" owner="factory" :size="26" class="lane-glyph" />
              <span>{{ item.label }}</span>
            </li>
          </ul>
        </figure>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-7);
  text-align: center;
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.line em {
  color: var(--tone);
  font-style: normal;
}

.faces {
  display: flex;
  align-items: flex-start;
  gap: var(--deck-s-7);
}

.become {
  display: flex;
  align-items: flex-start;
  gap: var(--deck-s-7);
}

.face {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-4);
  margin: 0;
}

.face img {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 6px var(--tone);
}

.face figcaption {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
  white-space: nowrap;
}

.caption {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-3);
}

.lane {
  display: grid;
  gap: var(--deck-s-2);
  margin-top: var(--deck-s-1);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
  text-align: left;
}

.lane li {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
  font-weight: 560;
  line-height: 1.25;
  white-space: nowrap;
}

.lane-glyph {
  color: var(--ui-text-toned);
}

/* Parallel bars (||) sitting level with the faces: running alongside, not replacing. */
.parallel {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  height: 200px;
  padding-inline: var(--deck-s-2);
}

.parallel i {
  display: block;
  width: 10px;
  height: 92px;
  background: var(--ui-border-accented);
}

.parallel i:first-child {
  background: var(--deck-human);
}

.parallel i:last-child {
  background: var(--deck-factory);
}

/* Space is held before the click, so my face does not jump when the agent arrives. */
.become {
  opacity: 0;
  translate: calc(var(--deck-s-5) * -1) 0;
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.become[data-on] {
  opacity: 1;
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .become {
    transition: none;
  }
}
</style>
