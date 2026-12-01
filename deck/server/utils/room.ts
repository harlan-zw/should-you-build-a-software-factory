import type { Answers, Factory, Point, PointGroup, Question, Role, RoomSummary, Stage, Vote } from '../../shared/room'
import { averagePoint, FACTORIES, pointOf, QUESTIONS, ROLES, TRADEOFF_IDS, TRADEOFFS, VOTES } from '../../shared/room'

/**
 * Pure core of the room console: parses untrusted request bodies into
 * precise types, decides whether a submission may land, and builds the
 * summary the stage shows. Storage lives in `room-store.ts`.
 */

export type Result<T> = { _tag: 'Ok', value: T } | { _tag: 'Err', message: string }

export interface SurveyResponse { deviceId: string, role: Role, factory: Factory, answers: Answers }
export interface VoteResponse { deviceId: string, vote: Vote }

export type Submission
  = | { _tag: 'Survey', response: SurveyResponse }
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

/** Every trade-off needs one answer, and that answer must be one of its two corners. */
export function parseAnswers(value: unknown): Result<Answers> {
  if (!isRecord(value))
    return err('answers must be an object with one corner per trade-off.')
  const extra = Object.keys(value).find(key => !(TRADEOFF_IDS as readonly string[]).includes(key))
  if (extra)
    return err(`answers has an unknown trade-off: ${extra}.`)
  const answers: Record<string, string> = {}
  for (const tradeoff of TRADEOFFS) {
    const corners: readonly string[] = tradeoff.options.map(option => option.corner)
    const answer = value[tradeoff.id]
    if (typeof answer !== 'string' || !corners.includes(answer))
      return err(`answers.${tradeoff.id} must be ${corners.join(' or ')}.`)
    answers[tradeoff.id] = answer
  }
  return ok(answers as Answers)
}

/** A body is either a survey response or a block vote, never both. */
export function parseSubmission(body: unknown): Result<Submission> {
  if (!isRecord(body))
    return err('Send a JSON object.')
  const deviceId = parseDeviceId(body.deviceId)
  if (deviceId._tag === 'Err')
    return deviceId
  const hasVote = 'vote' in body
  const hasSurvey = 'role' in body || 'factory' in body || 'answers' in body
  if (hasVote && hasSurvey)
    return err('Send a survey response or a vote, not both.')
  if (hasVote) {
    if (typeof body.vote !== 'string' || !voteIds.includes(body.vote))
      return err('vote must be block or fold.')
    return ok({ _tag: 'Vote', response: { deviceId: deviceId.value, vote: body.vote as Vote } })
  }
  if (typeof body.role !== 'string' || !roleIds.includes(body.role))
    return err(`role must be one of: ${roleIds.join(', ')}.`)
  if (typeof body.factory !== 'string' || !factoryIds.includes(body.factory))
    return err(`factory must be one of: ${factoryIds.join(', ')}.`)
  const answers = parseAnswers(body.answers)
  if (answers._tag === 'Err')
    return answers
  return ok({
    _tag: 'Survey',
    response: { deviceId: deviceId.value, role: body.role as Role, factory: body.factory as Factory, answers: answers.value },
  })
}

export function parseStage(body: unknown): Result<Stage> {
  if (!isRecord(body) || typeof body.question !== 'string' || !questionIds.includes(body.question))
    return err(`question must be one of: ${questionIds.join(', ')}.`)
  return ok({ question: body.question as Question })
}

/** A survey response lands only while the survey is open; a vote only while the block question is. */
export function admitSubmission(stage: Stage, submission: Submission): Result<Submission> {
  const needs: Question = submission._tag === 'Survey' ? 'survey' : 'block'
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

/** "Yes" and "A small one" both run a factory. */
const runsFactory = (factory: Factory) => factory !== 'no'

export function summarize(surveys: readonly SurveyResponse[], votes: readonly VoteResponse[]): RoomSummary {
  const roles = Object.fromEntries(ROLES.map(role => [role.id, 0])) as Record<Role, number>
  for (const response of surveys)
    roles[response.role] += 1
  const points = surveys.map(response => ({ point: pointOf(response.answers), runs: runsFactory(response.factory) }))
  const block = votes.filter(vote => vote.vote === 'block').length
  return {
    count: surveys.length,
    average: averagePoint(points.map(dot => dot.point)),
    points,
    byFactory: {
      runs: group(points.filter(dot => dot.runs).map(dot => dot.point)),
      none: group(points.filter(dot => !dot.runs).map(dot => dot.point)),
    },
    roles,
    votes: { count: votes.length, block, fold: votes.length - block },
  }
}

function group(points: readonly Point[]): PointGroup {
  return { count: points.length, average: averagePoint(points) }
}

export function parseSurveyResponse(value: unknown): Result<SurveyResponse> {
  const parsed = parseSubmission(value)
  return parsed._tag === 'Ok' && parsed.value._tag === 'Survey' ? ok(parsed.value.response) : err('Not a survey response.')
}

export function parseVoteResponse(value: unknown): Result<VoteResponse> {
  const parsed = parseSubmission(value)
  return parsed._tag === 'Ok' && parsed.value._tag === 'Vote' ? ok(parsed.value.response) : err('Not a vote.')
}
