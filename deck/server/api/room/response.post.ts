import { createError, defineEventHandler, readBody } from 'h3'
import { admitSubmission, parseSubmission } from '../../utils/room'
import { getStage, saveSubmission } from '../../utils/room-store'

/** One response per device and question. A later submit replaces the earlier one. */
export default defineEventHandler(async (event) => {
  const parsed = parseSubmission(await readBody(event))
  if (parsed._tag === 'Err')
    throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: parsed.message })
  const admitted = admitSubmission(await getStage(), parsed.value)
  if (admitted._tag === 'Err')
    throw createError({ statusCode: 409, statusMessage: 'Conflict', message: admitted.message })
  await saveSubmission(admitted.value)
  return { ok: true }
})
