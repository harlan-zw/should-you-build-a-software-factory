import { tokenize } from 'rangi'
import { tokyoNight } from 'rangi/themes'

/** Tokenize the complete file so Vue blocks and multiline comments keep their context. */
export function highlightLines(code: string, lang: string): string[] {
  const lines = ['']
  for (const token of tokenize(code, { lang })) {
    const color = token.type ? tokyoNight.tokens[token.type] : undefined
    const fragments = token.text.split('\n')
    for (const [index, fragment] of fragments.entries()) {
      if (index)
        lines.push('')
      const escaped = fragment.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      lines[lines.length - 1] += color ? `<span style="color:${color}">${escaped}</span>` : escaped
    }
  }
  return lines
}
