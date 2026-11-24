import { defineEventHandler, getQuery, setHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'
import QRCode from 'qrcode'

/**
 * QR code for the audience feedback address, drawn at request time from
 * `runtimeConfig.public.feedbackUrl` (env `NUXT_PUBLIC_FEEDBACK_URL`). Light
 * modules on a transparent ground so it reads on the dark stage. Until the
 * address is set, or when `?placeholder=1` asks for it, the code encodes the
 * literal `PLACEHOLDER` and the response says so in `x-deck-qr`, so a slide
 * can label it and nobody scans a fake address.
 */
export default defineEventHandler(async (event) => {
  const url = String(useRuntimeConfig(event).public.feedbackUrl ?? '')
  const placeholder = getQuery(event).placeholder === '1' || !/^https?:\/\//i.test(url)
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
