<script setup lang="ts">
import type { DeckGlyphName } from '~/components/DeckGlyph.vue'
import { defineSlide } from '#imports'

interface Constraint {
  glyph: DeckGlyphName
  title: string
}

const constraints: Constraint[] = [
  { glyph: 'local-server', title: 'No clouds' },
  { glyph: 'flat-sub', title: 'Use existing subscriptions' },
  { glyph: 'workflow', title: 'Re-use my workflow' },
  { glyph: 'infra', title: 'Don\'t reinvent infrastructure' },
  { glyph: 'disclosure', title: 'Must not speak for me' },
]

defineSlide({
  title: 'My constraints',
  chapter: 'How',
})
</script>

<template>
  <DeckAtmosphere palette="dawn" edge="top-right" intensity="subtle" />
  <DeckHeading size="md">
    My constraints
  </DeckHeading>

  <ol class="constraints" aria-label="Five constraints for building my software factory">
    <li
      v-for="(item, index) in constraints"
      :key="item.title"
      class="row deck-rise"
      :style="{ '--i': index * 0.14 }"
    >
      <DeckGlyph :name="item.glyph" owner="human" :size="38" framed class="row-glyph" />
      <strong class="title">{{ item.title }}</strong>
    </li>
  </ol>
</template>

<style scoped>
.constraints {
  display: grid;
  width: 100%;
  margin-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border-accented);
}

.row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-6);
  padding: var(--deck-s-4) 0;
  border-bottom: 1px solid var(--ui-border);
}

.row-glyph {
  color: var(--ui-text-highlighted);
}

.title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}
</style>
