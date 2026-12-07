<script setup lang="ts">
import type { DeckGlyphName } from '~/components/DeckGlyph.vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

const chips: { label: string, glyph: DeckGlyphName }[] = [
  { label: 'Laptop or homelab', glyph: 'local-server' },
  { label: '0 inbound ports', glyph: 'zero-ports' },
  { label: 'Use your sub', glyph: 'flat-sub' },
  { label: '4 risk presets', glyph: 'primitives' },
]

defineSlide({
  title: 'Open-source?',
  layout: 'hero',
  chapter: 'What next?',
  clicks: 1,
})
</script>

<template>
  <DeckAtmosphere palette="dusk" edge="perimeter" :intensity="click >= 1 ? 'present' : 'subtle'" />
  <p v-if="click < 1" class="line deck-rise">
    Open-source?
  </p>

  <div v-else class="oss deck-rise">
    <a href="https://github.com/harlan-zw/pulld" target="_blank" rel="noopener noreferrer" class="repo-link deck-panel deck-surface-emphasis">
      <UIcon name="i-simple-icons-github" class="gh-ico" aria-hidden="true" />
      <span>harlan-zw/pulld</span>
    </a>

    <ul class="chips" aria-label="pulld open-source highlights">
      <li v-for="chip in chips" :key="chip.label">
        <DeckChip owner="factory" mono size="meta" class="cap-chip">
          <DeckGlyph :name="chip.glyph" owner="factory" :size="18" class="cap-ico" />
          <span>{{ chip.label }}</span>
        </DeckChip>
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

.oss {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-7);
}

.repo-link {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-5);
  padding: var(--deck-s-5) var(--deck-s-7);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-stat);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
  text-decoration: none;
}

.gh-ico {
  width: 64px;
  height: 64px;
  color: var(--deck-factory);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--deck-s-4);
}

.cap-chip :deep(.swatch) {
  display: none;
}

.cap-ico {
  color: var(--ui-text-toned);
}
</style>
