import { defineEventHandler, setResponseHeaders, setResponseStatus } from 'h3'

/**
 * Allows presenting offline-safe from `http://localhost:3031/1?prod=1` while still
 * broadcasting live slide updates and receiving audience reactions from production.
 */
export default defineEventHandler((event) => {
  if (!event.path.startsWith('/api/live'))
    return
  setResponseHeaders(event, {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type, x-room-key',
  })
  if (event.method === 'OPTIONS') {
    setResponseStatus(event, 204)
    return ''
  }
})
