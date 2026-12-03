import { defineEventHandler, setHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'
import QRCode from 'qrcode'

/**
 * QR code for the room console, drawn at request time from
 * `runtimeConfig.public.roomUrl` (env `NUXT_PUBLIC_ROOM_URL`). Light modules
 * on a transparent ground, like `/qr.svg`. Until the address is a real URL,
 * the code encodes `PLACEHOLDER` and `x-deck-qr` says so.
 */
export default defineEventHandler(async (event) => {
  const url = String(useRuntimeConfig(event).public.roomUrl ?? '')
  const placeholder = !/^https?:\/\//i.test(url)
  const svg = await QRCode.toString(placeholder ? 'PLACEHOLDER' : url, {
    type: 'svg',
    margin: 0,
    errorCorrectionLevel: 'M',
    color: { dark: '#f4f4f5ff', light: '#00000000' },
  })
  setHeader(event, 'content-type', 'image/svg+xml; charset=utf-8')
  setHeader(event, 'cache-control', 'no-store')
  setHeader(event, 'x-deck-qr', placeholder ? 'placeholder' : 'live')
  return svg
})
