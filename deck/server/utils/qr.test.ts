import { describe, expect, it } from 'vitest'
import { renderQrSvg } from './qr'

describe('renderQrSvg', () => {
  it('renders a high-contrast dark-on-light SVG with crisp edges for a URL', () => {
    const svg = renderQrSvg('https://software-factory.harlanzw.com/live')
    expect(svg).toMatch(/^<svg\b[^>]+shape-rendering="crispEdges">/)
    expect(svg).toContain('fill="#f4f4f5"')
    expect(svg).toContain('stroke="#09090b"')
    expect(svg).toMatch(/<\/svg>\s*$/)
  })
})
