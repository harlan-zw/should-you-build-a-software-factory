import { defineNuxtConfig } from 'nuxt/config'
import { join } from 'pathe'
import { iconAliasMap, iconBundleList } from './shared/icons'
import { UI_ICON_SLOTS } from './shared/icons/ui-slots'

const currentDir = import.meta.dirname

// Register every semantic icon role (and its synonym aliases) as a global @nuxt/icon
// alias, generated from the registry for the active set. Role names then resolve
// EVERYWHERE — raw Nuxt UI components (`<UButton icon="next">`), data-array `icon:`
// fields, `<Icon name="next">`, content, app.config slots, AND our UiIcon/UiButton
// (which pass the name straight through). Because resolution happens here at build time,
// the role registry never ships to the client runtime. Swapping ACTIVE_ICON_SET
// regenerates the map on restart (config-theming over wrappers, per DESIGN.md). Values
// MUST be `prefix:name` (not `i-...`): @nuxt/icon re-prefixes an alias target with `i-`,
// so an `i-` value becomes a broken `i-i-...`. iconAliasMap handles that + synonyms.
const iconAliases = iconAliasMap()

// Design system layer: design language extended by every app — UI primitives, tokens, fonts,
// motion, chart helpers, formatters, design vocabularies (Status, severity), cross-cutting UI
// affordances (eject, feedback widget contracts).
//
// Per ADR-0042 (pragmatic rule): MAY know domain shapes; MUST NOT import runtime services
// (no useFetch, Drizzle, Caller, billing, auth, useRuntimeConfig). Storybook test: renders with
// prop fixtures alone. Placement contract for components: ADR-0029. Components MUST NOT be
// prefixed Pro/Admin/Tool/Docs/Learn — the layer name is the scope. Internal taxonomy:
// components/{container,data,element}/.

export default defineNuxtConfig({
  imports: { autoImport: false },

  nitro: {
    imports: { autoImport: false },
    alias: {
      // `@nuxt/image@2.1.0` reaches `useRuntimeConfig` through
      // `nitro/runtime-config` — the nitro v3 package — in
      // `runtime/server/routes/_ipx.js` and `runtime/server/utils/image.js`. It
      // declares no peer dependency for it, and this project runs Nuxt 4.5 on
      // nitropack v2, where that specifier does not exist. Without this alias
      // every app builds a server bundle importing a package that is not
      // installed and boots to `Cannot find package 'nitro'`.
      //
      // A `patchedDependencies` entry cannot express this. `pnpm patch`
      // extracts a PRISTINE copy that imports from `#imports`, so the diff comes
      // out empty — the bad bytes live in pnpm's unpacked store layer and
      // re-materialise on any install, three times in one session, machine-wide
      // across every checkout sharing the store. An alias is immune to that
      // because it never depends on what is on disk.
      //
      // Remove when the app moves to nitro v3, or when @nuxt/image ships the v2
      // compatibility path its sibling @nuxt/scripts@2.0.0-beta.2 already
      // carries (`resolveNitroImport` probing `nitro/app`, `nitro/cache`,
      // `nitro/h3`, `nitro/runtime-config`, falling back to `nitropack/runtime`).
      'nitro/runtime-config': 'nitropack/runtime',
    },
  },

  // Nuxt UI collects its app-config slots into the icon client bundle during
  // module setup. Declare the semantic mapping here as well as in app.config
  // so its default Lucide slots never become a second implicit allowlist.
  appConfig: {
    ui: { icons: UI_ICON_SLOTS },
  },

  modules: [
    '@comark/nuxt',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/scripts',
    'motion-v/nuxt',
    'reka-ui/nuxt',
    '@nuxt/ui',
  ],

  css: [
    join(currentDir, './css/global.css'),
  ],

  components: {
    dirs: [
      {
        path: join(currentDir, './app/components'),
        pathPrefix: false,
        // Higher priority so design-system primitives win shadow conflicts against root
        // app/components/* of the same basename (e.g. content/Alert.vue, owned by the
        // content team — left in place; design-system's Alert is the canonical one).
        priority: 10,
      },
    ],
  },

  // Canonical type stack for every surface that extends this layer (root app
  // + apps/brand-kit brand-kit). Keep in sync via this single block —
  // don't redeclare in root or app configs.
  fonts: {
    // Both families are global. CSS variable discovery cannot add another
    // face, so avoid parsing every component style during each Vite build.
    processCSSVariables: false,
    families: [
      // Variable wght axis as a RANGE (not discrete cuts) so the --wght-* tokens
      // (430/540/620/680) interpolate instead of snapping to 100-step statics.
      // Capped 400–700: ExtraLight (200–300) reads broken at body sizes. Width is
      // likewise a range so the --wdth-* axis interpolates.
      { name: 'Hubot Sans', weights: ['400 700'], stretch: '75% 125%', global: true },
      { name: 'Fira Code', weights: [400, 500], global: true },
    ],
  },

  icon: {
    aliases: iconAliases,
    // Ship only the active set's resolved role icons. Explicit raw ids outside
    // that curated bundle resolve through Iconify at runtime.
    provider: 'iconify',
    serverBundle: false,
    clientBundle: {
      icons: iconBundleList(),
      scan: false,
    },
  },

  ui: {
    experimental: { componentDetection: true },
    content: true,
    theme: {
      colors: ['primary', 'secondary', 'tertiary', 'info', 'success', 'warning', 'error', 'pro'],
    },
  },

})
