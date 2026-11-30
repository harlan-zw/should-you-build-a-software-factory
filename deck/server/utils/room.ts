import type { Bucket, Factory, Question, Role, RoomSummary, Split, SplitGroup, Stage, Vote } from '../../shared/room'
import { BUCKET_IDS, FACTORIES, QUESTIONS, ROLES, roundSplit, VOTES } from '../../shared/room'

/**
 * Pure core of the room console: parses untrusted request bodies into
 * precise types, decides whether a submission may land, and builds the
 * summary the stage shows. Storage lives in `room-store.ts`.
 */

export type Result<T> = { _tag: 'Ok', value: T } | { _tag: 'Err', message: string }

export interface BudgetResponse { deviceId: string, role: Role, factory: Factory, split: Split }
export interface VoteResponse { deviceId: string, vote: Vote }

export type Submission
  = | { _tag: 'Budget', response: BudgetResponse }
    | { _tag: 'Vote', response: VoteResponse }

const ok = <T>(value: T): Result<T> => ({ _tag: 'Ok', value })
const err = <T>(message: string): Result<T> => ({ _tag: 'Err', message })

const DEVICE_ID = /^[\w-]{8,64}$/
const roleIds: readonly string[] = ROLES.map(role => role.id)
const factoryIds: readonly string[] = FACTORIES.map(factory => factory.id)
const voteIds: readonly string[] = VOTES.map(vote => vote.id)
const questionIds: readonly string[] = QUESTIONS

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function parseDeviceId(value: unknown): Result<string> {
  return typeof value === 'string' && DEVICE_ID.test(value)
    ? ok(value)
    : err('deviceId must be 8 to 64 letters, digits, dashes, or underscores.')
}

export function parseSplit(value: unknown): Result<Split> {
  if (!isRecord(value))
    return err('split must be an object of whole percents.')
  const extra = Object.keys(value).find(key => !(BUCKET_IDS as readonly string[]).includes(key))
  if (extra)
    return err(`split has an unknown bucket: ${extra}.`)
  const split = {} as Split
  for (const id of BUCKET_IDS) {
    const percent = value[id]
    if (typeof percent !== 'number' || !Number.isInteger(percent) || percent < 0 || percent > 100)
      return err(`split.${id} must be a whole number from 0 to 100.`)
    split[id] = percent
  }
  const total = BUCKET_IDS.reduce((sum, id) => sum + split[id], 0)
  return total === 100 ? ok(split) : err(`split must sum to 100, not ${total}.`)
}

/** A body is either a budget response or a block vote, never both. */
export function parseSubmission(body: unknown): Result<Submission> {
  if (!isRecord(body))
    return err('Send a JSON object.')
  const deviceId = parseDeviceId(body.deviceId)
  if (deviceId._tag === 'Err')
    return deviceId
  const hasVote = 'vote' in body
  const hasBudget = 'role' in body || 'factory' in body || 'split' in body
  if (hasVote && hasBudget)
    return err('Send a budget response or a vote, not both.')
  if (hasVote) {
    if (typeof body.vote !== 'string' || !voteIds.includes(body.vote))
      return err('vote must be block or fold.')
    return ok({ _tag: 'Vote', response: { deviceId: deviceId.value, vote: body.vote as Vote } })
  }
  if (typeof body.role !== 'string' || !roleIds.includes(body.role))
    return err(`role must be one of: ${roleIds.join(', ')}.`)
  if (typeof body.factory !== 'string' || !factoryIds.includes(body.factory))
    return err(`factory must be one of: ${factoryIds.join(', ')}.`)
  const split = parseSplit(body.split)
  if (split._tag === 'Err')
    return split
  return ok({
    _tag: 'Budget',
    response: { deviceId: deviceId.value, role: body.role as Role, factory: body.factory as Factory, split: split.value },
  })
}

export function parseStage(body: unknown): Result<Stage> {
  if (!isRecord(body) || typeof body.question !== 'string' || !questionIds.includes(body.question))
    return err(`question must be one of: ${questionIds.join(', ')}.`)
  return ok({ question: body.question as Question })
}

/** A budget response lands only while the budget question is open; a vote only while the block question is. */
export function admitSubmission(stage: Stage, submission: Submission): Result<Submission> {
  const needs: Question = submission._tag === 'Budget' ? 'budget' : 'block'
  return stage.question === needs ? ok(submission) : err(`The ${needs} question is not open.`)
}

/** Without a configured key (local dev) the stage is open to anyone. */
export function checkStageKey(configured: string, provided: unknown): Result<true> {
  if (!configured)
    return ok(true)
  return provided === configured ? ok(true) : err('A valid x-room-key header is required.')
}

/** Stored values come back as unknown; anything malformed is skipped, not trusted. */
export function readStage(value: unknown): Stage {
  const parsed = parseStage(value)
  return parsed._tag === 'Ok' ? parsed.value : { question: 'closed' }
}

export function summarize(budgets: readonly BudgetResponse[], votes: readonly VoteResponse[]): RoomSummary {
  const roles = Object.fromEntries(ROLES.map(role => [role.id, 0])) as Record<Role, number>
  for (const response of budgets)
    roles[response.role] += 1
  const block = votes.filter(vote => vote.vote === 'block').length
  return {
    count: budgets.length,
    split: averageSplit(budgets),
    byFactory: {
      runs: group(budgets.filter(response => response.factory !== 'no')),
      none: group(budgets.filter(response => response.factory === 'no')),
    },
    roles,
    votes: { count: votes.length, block, fold: votes.length - block },
  }
}

function group(budgets: readonly BudgetResponse[]): SplitGroup {
  return { count: budgets.length, split: averageSplit(budgets) }
}

function averageSplit(budgets: readonly BudgetResponse[]): Split | null {
  if (!budgets.length)
    return null
  const sums = Object.fromEntries(BUCKET_IDS.map(id => [id, 0])) as Record<Bucket, number>
  for (const { split } of budgets) {
    for (const id of BUCKET_IDS)
      sums[id] += split[id]
  }
  return roundSplit(sums)
}

export function parseBudgetResponse(value: unknown): Result<BudgetResponse> {
  const parsed = parseSubmission(value)
  return parsed._tag === 'Ok' && parsed.value._tag === 'Budget' ? ok(parsed.value.response) : err('Not a budget response.')
}

export function parseVoteResponse(value: unknown): Result<VoteResponse> {
  const parsed = parseSubmission(value)
  return parsed._tag === 'Ok' && parsed.value._tag === 'Vote' ? ok(parsed.value.response) : err('Not a vote.')
}
