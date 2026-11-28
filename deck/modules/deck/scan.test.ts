import { describe, expect, it } from 'vitest'
import { scanSlideSource } from './scan'

const slide = (script: string, template: string) => `<script setup lang="ts">\n${script}\n</script>\n<template>\n${template}\n</template>\n`

describe('scanSlideSource', () => {
  it('reads defineSlide metadata and counts click steps', () => {
    const src = slide(
      `import { defineSlide } from '#imports'
defineSlide({ title: 'Hands up', layout: 'center', chapter: 'Hook', notes: \`Most hands for 1.\nFew for 3.\` })`,
      `<div><DeckClick>a</DeckClick><DeckClick>b</DeckClick><DeckClick at="5">c</DeckClick></div>`,
    )
    const result = scanSlideSource('/x/020-hands-up.vue', src)
    expect(result._tag).toBe('Ok')
    if (result._tag !== 'Ok')
      return
    expect(result.meta).toMatchObject({ id: '020-hands-up', title: 'Hands up', layout: 'center', chapter: 'Hook', clicks: 5 })
    expect(result.meta.notes).toBe('Most hands for 1.\nFew for 3.')
  })

  it('counts DeckItch and DeckFix as click steps, explicit at wins', () => {
    const result = scanSlideSource('/x/070.vue', slide(`defineSlide({ title: 'T' })`, `<div><DeckItch at="1">a</DeckItch><DeckItch :at="2">b</DeckItch><DeckFix at="5">c</DeckFix></div>`))
    expect(result).toMatchObject({ _tag: 'Ok', meta: { clicks: 5 } })
  })

  it('explicit clicks override the template count', () => {
    const result = scanSlideSource('/x/050.vue', slide(`defineSlide({ title: 'T', clicks: 4 })`, `<DeckWords />`))
    expect(result).toMatchObject({ _tag: 'Ok', meta: { clicks: 4 } })
  })

  it('reads loop and rejects unknown loops', () => {
    expect(scanSlideSource('/x/1.vue', slide(`defineSlide({ title: 'T', loop: 'close-off' })`, `<div />`))).toMatchObject({ _tag: 'Ok', meta: { loop: 'close-off' } })
    expect(scanSlideSource('/x/1.vue', slide(`defineSlide({ title: 'T', loop: 'ship' })`, `<div />`))).toMatchObject({ _tag: 'Err' })
  })

  it('defaults layout and notes', () => {
    const result = scanSlideSource('/x/010.vue', slide(`defineSlide({ title: 'T' })`, `<div />`))
    expect(result).toMatchObject({ _tag: 'Ok', meta: { layout: 'default', notes: '', clicks: 0 } })
  })

  it('rejects a slide without a static title', () => {
    const result = scanSlideSource('/x/010.vue', slide(`const t = 'x'\ndefineSlide({ title: t })`, `<div />`))
    expect(result._tag).toBe('Err')
  })

  it('rejects an unknown layout', () => {
    const result = scanSlideSource('/x/010.vue', slide(`defineSlide({ title: 'T', layout: 'wide' })`, `<div />`))
    expect(result).toMatchObject({ _tag: 'Err', reason: expect.stringContaining('layout') })
  })
})
