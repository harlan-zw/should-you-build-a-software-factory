import type { H3Event } from 'h3'
import type { RoomState, Stage } from '../../shared/room'
import type { BudgetResponse, Result, Submission, VoteResponse } from './room'
import { createError, getHeader } from 'h3'
import { useRuntimeConfig, useStorage } from 'nitropack/runtime'
import { checkStageKey, parseBudgetResponse, parseVoteResponse, readStage, summarize } from './room'

/**
 * Effectful shell of the room console. One storage key per device and
 * question, so two phones submitting at once never overwrite each other.
 */
const storage = () => useStorage('room')

export async function getStage(): Promise<Stage> {
  return readStage(await storage().getItem('stage'))
}

export async function setStage(stage: Stage) {
  await storage().setItem('stage', stage)
}

export async function saveSubmission(submission: Submission) {
  const prefix = submission._tag === 'Budget' ? 'budget' : 'vote'
  await storage().setItem(`${prefix}:${submission.response.deviceId}`, submission.response)
}

export async function getRoomState(): Promise<RoomState> {
  const [stage, budgets, votes] = await Promise.all([
    getStage(),
    readAll('budget', parseBudgetResponse),
    readAll('vote', parseVoteResponse),
  ])
  return { stage, summary: summarize(budgets, votes) }
}

/** Removes every key by name: `clear()` on a prefixed memory mount left keys behind. */
export async function resetRoom() {
  const keys = await storage().getKeys()
  await Promise.all(keys.map(key => storage().removeItem(key)))
}

/** Stage and reset need `x-room-key` once `NUXT_ROOM_STAGE_KEY` is set. */
export function requireStageKey(event: H3Event) {
  const configured = String(useRuntimeConfig(event).roomStageKey ?? '')
  const allowed = checkStageKey(configured, getHeader(event, 'x-room-key'))
  if (allowed._tag === 'Err')
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized', message: allowed.message })
}

async function readAll<T extends BudgetResponse | VoteResponse>(
  prefix: string,
  parse: (value: unknown) => Result<T>,
): Promise<T[]> {
  const keys = await storage().getKeys(prefix)
  const items = await storage().getItems(keys)
  return items.flatMap(({ key, value }) => {
    const parsed = parse(value)
    if (parsed._tag === 'Ok')
      return [parsed.value]
    console.warn(`[room] skipped malformed ${key}: ${parsed.message}`)
    return []
  })
}
