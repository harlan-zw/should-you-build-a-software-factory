import { defineEventHandler } from 'h3'

const BOARD_URL = 'https://agent.harlanzw.com/'

/**
 * Checks whether the live Harlan Agent board is reachable and reports its
 * `frame-ancestors` allowlist so the slide only mounts the iframe when the
 * browser will actually allow it to render (falling back cleanly offline).
 */
export default defineEventHandler(async () => {
  try {
    const response = await fetch(BOARD_URL, {
      method: 'HEAD',
      signal: AbortSignal.timeout(1500),
    })
    if (!response.ok)
      return { live: false, frameAncestors: [] as string[] }

    const csp = response.headers.get('content-security-policy') ?? ''
    const match = csp.match(/frame-ancestors\s+([^;]+)/i)
    const frameAncestors = match?.[1] ? match[1].trim().split(/\s+/) : []
    return { live: true, frameAncestors }
  }
  catch {
    return { live: false, frameAncestors: [] as string[] }
  }
})
