import { createError, defineEventHandler, readBody } from 'h3'
import { parseStage } from '../../utils/room'
import { requireStageKey, setStage } from '../../utils/room-store'

export default defineEventHandler(async (event) => {
  requireStageKey(event)
  const parsed = parseStage(await readBody(event))
  if (parsed._tag === 'Err')
    throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: parsed.message })
  await setStage(parsed.value)
  return parsed.value
})
