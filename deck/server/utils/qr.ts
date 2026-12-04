import { create } from 'qrcode/lib/core/qrcode'
import { render } from 'qrcode/lib/renderer/svg-tag'

/**
 * Renders a light-on-transparent QR SVG using qrcode's pure-JS core + SVG tag renderer,
 * avoiding qrcode's Node server entry (pngjs/fs/zlib) so it runs cleanly in Cloudflare Workers.
 */
export function renderQrSvg(text: string): string {
  const data = create(text, { errorCorrectionLevel: 'M' })
  return render(data, {
    margin: 0,
    color: { dark: '#f4f4f5ff', light: '#00000000' },
  })
}
