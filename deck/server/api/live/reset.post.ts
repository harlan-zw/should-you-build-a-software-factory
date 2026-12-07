import { defineEventHandler, setHeader } from 'h3'
import { forwardToDurableIfNeeded, resetLiveReactions } from '../../utils/live-store'
import { requireStageKey } from '../../utils/room-store'

export default defineEventHandler(async (event) => {
  const forwarded = await forwardToDurableIfNeeded(event)
  if (forwarded)
    return forwarded
  requireStageKey(event)
  setHeader(event, 'cache-control', 'no-store')
  return resetLiveReactions(event)
})
