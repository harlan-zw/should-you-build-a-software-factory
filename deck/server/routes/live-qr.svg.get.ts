import { defineEventHandler, setHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'
import { renderQrSvg } from '../utils/qr'

/**
 * QR code for the live companion & synced slides page (`runtimeConfig.public.liveUrl`).
 * Light modules on a transparent ground so it stays crisp on Slide 1 and the corner badge.
 */
export default defineEventHandler((event) => {
  const url = String(useRuntimeConfig(event).public.liveUrl ?? 'https://software-factory.harlanzw.com/live')
  const svg = renderQrSvg(url)
  setHeader(event, 'content-type', 'image/svg+xml; charset=utf-8')
  setHeader(event, 'cache-control', import.meta.dev ? 'no-store' : 'public, max-age=300')
  return svg
})
