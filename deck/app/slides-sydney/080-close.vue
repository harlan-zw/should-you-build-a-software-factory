<script setup lang="ts">
import { defineSlide } from '#imports'
import { SOCIAL_LINKS } from '#shared/live'
import series from '../../../data/github/title-terrain.json'

/**
 * The close bookends the title: the same skyline from the same data, with the amber cell on its summit.
 * The talk opened on "You are the software factory" and "you must automate yourself"; it closes on that line.
 */
const pulldRepo = 'https://github.com/harlan-zw/pulld'
const kitRepo = 'https://github.com/harlan-zw/harlan-agent-kit'

const brands = [
  { name: 'Nuxt', logo: 'nuxt.svg' },
  { name: 'Unhead', logo: 'unhead.svg' },
  { name: 'Nuxt SEO', logo: 'nuxt-seo.png' },
  { name: 'gscdump', logo: 'gscdump.svg' },
  { name: 'skilld', logo: 'skilld.svg' },
  { name: 'mdream', logo: 'mdream.png' },
]

defineSlide({
  title: 'Free your main thread.',
  layout: 'hero',
})
</script>

<template>
  <DeckAtmosphere palette="dawn" edge="top" intensity="ambient" />
  <DeckSkyline class="skyline absolute inset-0" :series="series" />
  <div class="close">
    <div class="lead">
      <DeckHeading size="xl">
        Free your <span class="you">main thread</span>.
      </DeckHeading>
      <div class="speaker deck-rise" :style="{ '--i': 2 }">
        <img src="/harlan.png" alt="" width="112" height="112">
        <div>
          <p class="deck-card-title">
            Harlan Wilton
          </p>
          <p class="deck-label">
            Self-funded open-source dev · Nuxt core team
          </p>
        </div>
      </div>
      <div class="reach deck-rise" :style="{ '--i': 3 }">
        <div class="identity">
          <ul class="links" aria-label="Talk repositories">
            <li>
              <a :href="pulldRepo" target="_blank" rel="noopener noreferrer" class="gh-link">
                <DeckChip mono>
                  <UIcon name="i-simple-icons-github" class="gh-icon" aria-hidden="true" />
                  harlan-zw/pulld
                </DeckChip>
              </a>
            </li>
            <li>
              <a :href="kitRepo" target="_blank" rel="noopener noreferrer" class="gh-link">
                <DeckChip mono>
                  <UIcon name="i-simple-icons-github" class="gh-icon" aria-hidden="true" />
                  harlan-zw/harlan-agent-kit
                </DeckChip>
              </a>
            </li>
          </ul>
          <ul class="socials" aria-label="Social links">
            <li v-for="social in SOCIAL_LINKS" :key="social.label">
              <a :href="social.href" target="_blank" rel="noopener noreferrer" class="social-link">
                <UIcon v-if="social.icon" :name="social.icon" class="social-ico" aria-hidden="true" />
                <span>{{ social.detail }}</span>
              </a>
            </li>
          </ul>
          <ul class="brands" aria-label="Projects and products">
            <li v-for="brand in brands" :key="brand.name" class="brand">
              <img :src="`/sources/sydney/${brand.logo}`" width="38" height="38" alt="">
              <span>{{ brand.name }}</span>
            </li>
          </ul>
        </div>
        <a :href="pulldRepo" target="_blank" rel="noopener noreferrer" class="qr-monolith">
          <span class="chimney" aria-hidden="true">
            <i class="deck-tex" data-d="1" />
            <i class="deck-tex" data-d="2" />
            <i class="deck-tex" data-d="1" />
            <i class="deck-tex" data-d="3" />
            <i class="deck-tex" data-d="2" />
            <i class="deck-tex" data-d="1" />
          </span>
          <span class="deck-source qr-caption">scan · harlan-zw/pulld</span>
          <img
            src="/pulld-qr.svg"
            alt="QR code for github.com/harlan-zw/pulld"
            width="350"
            height="350"
            class="qr-img"
          >
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skyline {
  z-index: 0;
  pointer-events: none;
}

.close {
  position: relative;
  z-index: 2;
  display: grid;
  margin-bottom: auto;
  padding-top: var(--deck-s-6);
}

.lead {
  display: grid;
  gap: var(--deck-s-6);
}

.lead :deep(.deck-head) {
  margin-bottom: 0;
}

.you {
  color: var(--deck-human);
}

.speaker {
  display: flex;
  align-items: center;
  gap: var(--deck-s-5);
}

.speaker img {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: var(--elevation-flat);
}

.speaker .deck-card-title {
  font-size: var(--deck-fs-card);
}

.reach {
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  gap: var(--deck-s-7);
}

.identity {
  display: grid;
  gap: var(--deck-s-5);
  width: 620px;
}

.links {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-2);
}

.links a {
  text-decoration: none;
}

/* Links have no owner, so the chip drops its owner swatch. */
.links :deep(.chip) {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  padding-left: var(--deck-s-3);
}

.links :deep(.swatch) {
  display: none;
}

.gh-icon {
  width: 24px;
  height: 24px;
  color: var(--ui-text-highlighted);
}

.socials {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, max-content));
  gap: 12px var(--deck-s-6);
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 21px;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}

.social-ico {
  flex: none;
  width: 21px;
  height: 21px;
  color: var(--ui-text-highlighted);
}

.brands {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-4) var(--deck-s-5);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-small);
  font-weight: 600;
  white-space: nowrap;
}

.brand img {
  flex: none;
  width: 38px;
  height: 38px;
  object-fit: contain;
}

.qr-monolith {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-2);
  text-decoration: none;
}

/* Faint factory smoke cells rising above the monolith, strictly outside the QR's 4-module quiet zone. */
.chimney {
  display: grid;
  grid-template-columns: repeat(6, 18px);
  gap: 5px;
  --tone: var(--deck-factory);
  opacity: 0.7;
}

.chimney i {
  display: block;
  width: 18px;
  height: 18px;
}

.qr-img {
  display: block;
  width: 350px;
  height: 350px;
}

.qr-caption {
  letter-spacing: 0.04em;
}
</style>
