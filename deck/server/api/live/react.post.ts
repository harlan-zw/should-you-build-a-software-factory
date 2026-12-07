import { createError, defineEventHandler, readBody, setHeader } from 'h3'
import { parseLiveReactionBody } from '../../../shared/live'
import { forwardToDurableIfNeeded, recordLiveReaction } from '../../utils/live-store'

export default defineEventHandler(async (event) => {
  const forwarded = await forwardToDurableIfNeeded(event)
  if (forwarded)
    return forwarded
  const parsed = parseLiveReactionBody(await readBody(event))
  if (parsed._tag === 'Err')
    throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: parsed.message })
  setHeader(event, 'cache-control', 'no-store')
  return recordLiveReaction(parsed.value.emoji, parsed.value.slide, parsed.value.deviceId, event)
})
