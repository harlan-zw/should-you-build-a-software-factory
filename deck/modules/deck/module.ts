import type { DeckModuleOptions } from './registry'
import { addImports, createResolver, defineNuxtModule, useLogger } from '@nuxt/kit'
import { resolve } from 'pathe'
import { installDeckTemplates } from './registry'

/**
 * Deck module. Scans the slide files for `defineSlide({...})` with a static
 * AST, counts click steps, and exposes `#deck/slides` and `#deck/manifest` to the app and Nitro. Slides are ordered by file name.
 */
export default defineNuxtModule<DeckModuleOptions>({
  meta: {
    name: 'deck',
    configKey: 'deck',
    compatibility: { nuxt: '>=4.5.0 <6.0.0' },
  },
  defaults: nuxt => ({
    slidesDir: resolve(nuxt.options.srcDir, 'slides-sydney'),
  }),
  setup(options, nuxt) {
    const logger = useLogger('deck')
    const { resolve: r } = createResolver(import.meta.url)

    addImports([{ name: 'defineSlide', from: r('runtime/define-slide') }])
    installDeckTemplates(nuxt, options)

    nuxt.hook('modules:done', () => {
      logger.info(`slides from ${options.slidesDir}`)
    })
  },
})

declare module '@nuxt/schema' {
  interface NuxtConfig { deck?: Partial<DeckModuleOptions> }
  interface NuxtOptions { deck: DeckModuleOptions }
}
