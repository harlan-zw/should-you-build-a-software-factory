<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

const chips = [
  'pulld/presets',
  'definePulldPlugin()',
  '50 kB action',
  '17.6 kB CF relay',
]

defineSlide({
  title: 'Open-source?',
  layout: 'hero',
  chapter: 'What next?',
  clicks: 1,
})
</script>

<template>
  <p v-if="click < 1" class="line deck-rise">
    Open-source<em data-owner="human">?</em>
  </p>

  <div v-else class="oss deck-rise">
    <a href="https://github.com/harlan-zw/pulld" target="_blank" rel="noopener noreferrer" class="repo-link">
      <UIcon name="i-simple-icons-github" class="gh-ico" aria-hidden="true" />
      <span>harlan-zw/pulld</span>
    </a>

    <ul class="chips" aria-label="pulld open-source highlights">
      <li v-for="chip in chips" :key="chip" class="chip deck-panel">
        {{ chip }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.line em {
  color: var(--tone);
  font-style: normal;
}

.oss {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-7);
}

.repo-link {
  display: inline-flex;
  align-items: center;
  gap: 24px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 84px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
  text-decoration: none;
}

.gh-ico {
  width: 78px;
  height: 78px;
  color: var(--deck-factory);
}

.chips {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.chip {
  padding: 14px 24px;
  border-color: color-mix(in oklab, var(--deck-factory) 45%, var(--ui-border-accented));
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 600;
  white-space: nowrap;
}
</style>
