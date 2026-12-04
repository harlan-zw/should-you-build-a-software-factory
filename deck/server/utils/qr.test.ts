import { describe, expect, it } from 'vitest'
import { renderQrSvg } from './qr'

describe('renderQrSvg', () => {
  it('renders a transparent SVG with crisp edges for a URL', () => {
    const svg = renderQrSvg('https://software-factory.harlanzw.com/room')
    expect(svg).toMatch(/^<svg\b[^>]+shape-rendering="crispEdges">/)
    expect(svg).toContain('stroke="#f4f4f5"')
    expect(svg).toMatch(/<\/svg>\s*$/)
  })
})
