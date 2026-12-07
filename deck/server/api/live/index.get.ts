import { defineEventHandler, setHeader } from 'h3'
import { forwardToDurableIfNeeded, getLiveState } from '../../utils/live-store'

export default defineEventHandler(async (event) => {
  const forwarded = await forwardToDurableIfNeeded(event)
  if (forwarded)
    return forwarded
  setHeader(event, 'cache-control', 'no-store')
  return getLiveState(event)
})
