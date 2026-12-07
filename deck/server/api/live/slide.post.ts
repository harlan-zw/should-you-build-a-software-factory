import { createError, defineEventHandler, readBody, setHeader } from 'h3'
import { parseLiveSlideBody } from '../../../shared/live'
import { forwardToDurableIfNeeded, setLiveSlide } from '../../utils/live-store'
import { requireStageKey } from '../../utils/room-store'

export default defineEventHandler(async (event) => {
  const forwarded = await forwardToDurableIfNeeded(event)
  if (forwarded)
    return forwarded
  requireStageKey(event)
  const parsed = parseLiveSlideBody(await readBody(event))
  if (parsed._tag === 'Err')
    throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: parsed.message })
  setHeader(event, 'cache-control', 'no-store')
  return setLiveSlide(parsed.value.index, parsed.value.click, event)
})
