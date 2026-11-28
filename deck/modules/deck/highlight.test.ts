import { describe, expect, it } from 'vitest'
import { highlightLines } from '../../app/utils/highlightLines'

describe('highlightLines', () => {
  it('highlights TypeScript inside a Vue script block', () => {
    const lines = highlightLines('<script setup lang="ts">\nconst enabled = true\n</script>', 'html')
    expect(lines[1]).toMatch(/<span style="color:[^"]+">const<\/span>/)
  })

  it('keeps a multiline comment colored on every rendered line', () => {
    const lines = highlightLines('/* first\nsecond */', 'ts')
    expect(lines[1]).toMatch(/^<span style="color:[^"]+">second \*\/<\/span>$/)
  })

  it('escapes source markup instead of creating executable HTML', () => {
    const lines = highlightLines('<img src=x onerror=alert(1)>', 'plain')
    expect(lines).toEqual(['&lt;img src=x onerror=alert(1)&gt;'])
  })
})
