// Shared glyph vocabulary + defaults for "the Range" brand system
// (UiRangeMark + UiRangeTerrain). Kept in a plain module (not the `<script
// setup>` block) so these can be referenced as prop defaults without hitting
// the temporal-dead-zone ordering `defineProps` compiles to when it must lead
// the script block.

// Four mono shade characters, lightest to densest — the vocabulary the
// brand-kit sandbox established (`apps/brand-kit/app/pages/topo-crt.vue`,
// "ASCII mark" + "Terrain" sections).
export const RANGE_SHADE = ['░', '▒', '▓', '█'] as const

// The 18-point click trend from the sandbox's Terrain experiment — the
// default series UiRangeTerrain renders when a host doesn't pass its own.
export const RANGE_DEFAULT_SERIES = [12, 18, 15, 22, 28, 24, 33, 30, 38, 44, 40, 52, 48, 61, 58, 73, 69, 88]

// Front-to-back ridge opacity ladder — exact for the default 3 ridges,
// extends gracefully for a caller that asks for more.
export const RANGE_RIDGE_OPACITY = [1, 0.65, 0.4, 0.28, 0.18]
