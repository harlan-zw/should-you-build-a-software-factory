<script setup lang="ts">
/**
 * Edge-only OKLCH greydient atmosphere for narrative, threshold, manifesto, and closing slides.
 * Follows nuxtseo.com's governing rule: "atmosphere at the edges, silence at the center."
 *
 * - Consumes `--greydient-*` tokens already defined in `layers/design-system/css/global.css`.
 * - Full-bleeds onto the 1920x1080 `.deck-slide` canvas behind all content (`z-index: -1`).
 * - Never use on data, chart, table, code, or UI-mock slides. Never modify `<DeckSection>` dividers.
 */
export type DeckAtmospherePalette = 'dusk' | 'dawn' | 'twilight' | 'mist' | 'ink' | 'ash'
export type DeckAtmosphereEdge = 'top' | 'bottom-right' | 'top-right' | 'left' | 'right' | 'perimeter'
export type DeckAtmosphereIntensity = 'subtle' | 'ambient' | 'present'

const {
  palette = 'dusk',
  edge = 'top',
  intensity = 'subtle',
  grain = true,
  active = true,
} = defineProps<{
  palette?: DeckAtmospherePalette
  edge?: DeckAtmosphereEdge
  intensity?: DeckAtmosphereIntensity
  grain?: boolean
  /** Set false until a reveal click so atmosphere can warm in smoothly. */
  active?: boolean
}>()
</script>

<template>
  <div
    class="deck-atmo"
    aria-hidden="true"
    :data-edge="edge"
    :data-intensity="intensity"
    :data-grain="grain ? '' : undefined"
    :data-inactive="!active || undefined"
    :style="{ '--_deck-atmo-bg': `var(--greydient-${palette})` }"
  />
</template>

<style scoped>
/* Full-bleed across the 1920x1080 .deck-slide frame regardless of hero/default padding. */
.deck-atmo {
  position: absolute;
  inset: calc(var(--deck-pad-y) * -1) calc(var(--deck-pad-x) * -1) calc((var(--deck-pad-y) + 24px) * -1);
  z-index: -1;
  pointer-events: none;
  background-image: var(--_deck-atmo-bg, var(--greydient-dusk));
  opacity: var(--_deck-atmo-op, 0.22);
  transition: opacity 550ms var(--deck-ease);
}

.deck-atmo[data-intensity='subtle'] {
  --_deck-atmo-op: 0.2;
}

.deck-atmo[data-intensity='ambient'] {
  --_deck-atmo-op: 0.32;
}

.deck-atmo[data-intensity='present'] {
  --_deck-atmo-op: 0.44;
}

.deck-atmo[data-inactive] {
  opacity: 0;
}

/* Edge-only masks — center always stays calm and silent. */
.deck-atmo[data-edge='top'] {
  mask-image: radial-gradient(96% 52% at 50% -6%, black 0%, rgb(0 0 0 / 0.45) 42%, transparent 78%);
  -webkit-mask-image: radial-gradient(96% 52% at 50% -6%, black 0%, rgb(0 0 0 / 0.45) 42%, transparent 78%);
}

.deck-atmo[data-edge='bottom-right'] {
  mask-image: radial-gradient(64% 62% at 96% 96%, black 0%, rgb(0 0 0 / 0.42) 40%, transparent 76%);
  -webkit-mask-image: radial-gradient(64% 62% at 96% 96%, black 0%, rgb(0 0 0 / 0.42) 40%, transparent 76%);
}

.deck-atmo[data-edge='top-right'] {
  mask-image: radial-gradient(58% 54% at 96% 4%, black 0%, rgb(0 0 0 / 0.38) 40%, transparent 76%);
  -webkit-mask-image: radial-gradient(58% 54% at 96% 4%, black 0%, rgb(0 0 0 / 0.38) 40%, transparent 76%);
}

.deck-atmo[data-edge='left'] {
  mask-image: radial-gradient(44% 78% at -4% 52%, black 0%, rgb(0 0 0 / 0.4) 44%, transparent 80%);
  -webkit-mask-image: radial-gradient(44% 78% at -4% 52%, black 0%, rgb(0 0 0 / 0.4) 44%, transparent 80%);
}

.deck-atmo[data-edge='right'] {
  mask-image: radial-gradient(44% 78% at 104% 52%, black 0%, rgb(0 0 0 / 0.4) 44%, transparent 80%);
  -webkit-mask-image: radial-gradient(44% 78% at 104% 52%, black 0%, rgb(0 0 0 / 0.4) 44%, transparent 80%);
}

.deck-atmo[data-edge='perimeter'] {
  mask-image: radial-gradient(70% 66% at 50% 50%, transparent 46%, rgb(0 0 0 / 0.45) 78%, black 100%);
  -webkit-mask-image: radial-gradient(70% 66% at 50% 50%, transparent 46%, rgb(0 0 0 / 0.45) 78%, black 100%);
}

/* Fine static grain tooth — matches .ui-atmosphere[data-grain] from nuxtseo.com. */
.deck-atmo[data-grain]::after {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: '';
  opacity: 0.38;
  mix-blend-mode: soft-light;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}

@media (prefers-reduced-motion: reduce) {
  .deck-atmo {
    transition: none;
  }
}
</style>
