import { defineEventHandler } from 'h3'
import { requireStageKey, resetRoom } from '../../utils/room-store'

export default defineEventHandler(async (event) => {
  requireStageKey(event)
  await resetRoom()
  return { ok: true }
})
