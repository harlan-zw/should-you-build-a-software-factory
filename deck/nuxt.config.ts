import process from 'node:process'
import { resolve } from 'pathe'

const here = import.meta.dirname
const designSystem = resolve(here, 'layers/design-system')

export default defineNuxtConfig({
  extends: [designSystem],
  modules: ['@nuxt/ui', '@vueuse/nuxt', resolve(here, 'modules/deck/module')],
  components: [{ path: resolve(here, 'app/components'), pathPrefix: false }],
  imports: { autoImport: false },
  nitro: {
    imports: { autoImport: false },
    preset: 'cloudflare-durable',
    experimental: {
      websocket: true,
    },
    compatibilityDate: {
      cloudflare: '2026-12-01',
    },
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
  sourcemap: { server: false },
  css: [resolve(here, 'app/assets/main.css')],
  alias: { '#design/rangi': resolve(designSystem, 'shared/rangi.ts') },
  deck: { slidesDir: resolve(here, 'app/slides-sydney') },
  // Bundle every icon the slides use, so nothing is fetched from Iconify on stage.
  icon: { clientBundle: { scan: true } },
  runtimeConfig: {
    roomStageKey: '',
    public: {
      feedbackUrl: 'https://ai-engineer.harlanzw.com/',
      liveUrl: 'https://software-factory.harlanzw.com/live',
      roomUrl: 'https://software-factory.harlanzw.com/room',
    },
  },
  routeRules: { '/**': { headers: { 'x-robots-tag': 'noindex, nofollow' } } },
  devServer: { port: 3031 },
  devtools: { enabled: process.env.DECK_DEVTOOLS === '1' },
  future: { compatibilityVersion: 5 },
  compatibilityDate: '2026-05-01',
})
