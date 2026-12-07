import { create } from 'qrcode/lib/core/qrcode'
import { render } from 'qrcode/lib/renderer/svg-tag'

/**
 * Renders a high-contrast dark-on-light QR SVG with a proper quiet zone so phone cameras
 * lock on reliably from across a room. Uses qrcode's pure-JS core + SVG tag renderer
 * (no Node pngjs/fs/zlib) so it runs cleanly in Cloudflare Workers.
 */
export function renderQrSvg(text: string): string {
  const data = create(text, { errorCorrectionLevel: 'M' })
  return render(data, {
    margin: 2,
    color: { dark: '#09090bff', light: '#f4f4f5ff' },
  })
}
