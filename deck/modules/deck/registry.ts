import type { Nuxt } from '@nuxt/schema'
import type { SlideMeta } from './scan'
import { readFile } from 'node:fs/promises'
import { addTemplate, addTypeTemplate, resolveFiles } from '@nuxt/kit'
import { relative, resolve } from 'pathe'
import { scanSlideSource } from './scan'

export interface DeckModuleOptions {
  slidesDir: string
}

export async function scanSlides(slidesDir: string): Promise<SlideMeta[]> {
  const files = (await resolveFiles(slidesDir, '*.vue')).sort()
  const metas: SlideMeta[] = []
  const errors: string[] = []
  for (const file of files) {
    const result = scanSlideSource(file, await readFile(file, 'utf8'))
    if (result._tag === 'Err') {
      errors.push(`${relative(slidesDir, result.file)}: ${result.reason}`)
      continue
    }
    metas.push({ ...result.meta, index: metas.length + 1 })
  }
  if (errors.length > 0)
    throw new Error(`deck: slide scan failed\n${errors.map(e => `  ${e}`).join('\n')}`)
  return metas
}

export function installDeckTemplates(nuxt: Nuxt, options: DeckModuleOptions) {
  const templateDir = resolve(nuxt.options.buildDir, 'deck')

  const manifestTemplate = addTemplate({
    filename: 'deck/manifest.mjs',
    write: true,
    getContents: async () => {
      const slides = await scanSlides(options.slidesDir)
      return `export const slides = ${JSON.stringify(slides, null, 2)}\n`
    },
  })

  const slidesTemplate = addTemplate({
    filename: 'deck/slides.mjs',
    write: true,
    getContents: async () => {
      const slides = await scanSlides(options.slidesDir)
      const entries = slides.map(s => `  { meta: ${JSON.stringify(s)}, component: () => import(${JSON.stringify(s.file)}) },`)
      return `export const slides = [\n${entries.join('\n')}\n]\n`
    },
  })

  const scanPath = JSON.stringify(resolve(import.meta.dirname, 'scan'))
  // Sibling declaration files: TS resolves the alias to the .mjs, so an
  // ambient `declare module` would be shadowed by the inferred JSON shape.
  const manifestTypes = addTemplate({
    filename: 'deck/manifest.d.mts',
    write: true,
    getContents: async () => {
      const slides = await scanSlides(options.slidesDir)
      const ids = slides.map(s => JSON.stringify(s.id)).join(' | ') || 'never'
      return `import type { SlideMeta } from ${scanPath}\nexport type SlideId = ${ids}\nexport declare const slides: SlideMeta[]\n`
    },
  })
  const slidesTypes = addTemplate({
    filename: 'deck/slides.d.mts',
    write: true,
    getContents: () => `import type { SlideMeta } from ${scanPath}\nimport type { Component } from 'vue'\nexport declare const slides: Array<{ meta: SlideMeta, component: () => Promise<{ default: Component }> }>\n`,
  })
  // Nitro's tsconfig does not map nitro.alias, so the server side needs an
  // ambient declaration instead of the sibling files.
  addTypeTemplate({
    filename: 'deck/nitro.d.ts',
    getContents: () => [
      `declare module '#deck/manifest' { import type { SlideMeta } from ${scanPath}; export const slides: SlideMeta[] }`,
      '',
    ].join('\n'),
  }, { nuxt: false, nitro: true })

  nuxt.options.alias['#deck/manifest'] = manifestTemplate.dst
  nuxt.options.alias['#deck/slides'] = slidesTemplate.dst

  const nitro = (nuxt.options.nitro ??= {})
  nitro.alias ||= {}
  nitro.alias['#deck/manifest'] = manifestTemplate.dst
  if (nuxt.options.dev) {
    nitro.externals ||= {}
    const inline = nitro.externals.inline
    nitro.externals.inline = [...(Array.isArray(inline) ? inline : inline ? [inline] : []), templateDir]
  }

  // Fail the build early with the scan error instead of a broken template.
  nuxt.hook('modules:done', async () => {
    await scanSlides(options.slidesDir)
  })

  const watched = [manifestTemplate, slidesTemplate, manifestTypes, slidesTypes]
  nuxt.hook('builder:watch', async (_event, path) => {
    const abs = resolve(nuxt.options.srcDir, path)
    if (!abs.startsWith(options.slidesDir))
      return
    await nuxt.callHook('builder:generateApp', {
      filter: template => watched.some(t => t.dst === template.dst),
    })
  })
}
