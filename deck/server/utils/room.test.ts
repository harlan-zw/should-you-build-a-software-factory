import type { SurveyResponse, VoteResponse } from './room'
import { describe, expect, it } from 'vitest'
import { admitSubmission, checkStageKey, parseStage, parseSubmission, readStage, summarize } from './room'

const survey: SurveyResponse = {
  deviceId: 'device-0001',
  role: 'engineer',
  factory: 'yes',
  answers: { review: 'ship', backlog: 'ship', bot: 'money' },
}

describe('parseSubmission', () => {
  it('parses a survey response', () => {
    expect(parseSubmission(survey)).toEqual({ _tag: 'Ok', value: { _tag: 'Survey', response: survey } })
  })

  it('parses a vote', () => {
    expect(parseSubmission({ deviceId: 'device-0001', vote: 'fold' }))
      .toEqual({ _tag: 'Ok', value: { _tag: 'Vote', response: { deviceId: 'device-0001', vote: 'fold' } } })
  })

  it.each([
    ['a non-object body', 'hello'],
    ['an array body', [survey]],
    ['a missing deviceId', { ...survey, deviceId: undefined }],
    ['a short deviceId', { ...survey, deviceId: 'abc' }],
    ['a deviceId with a separator', { ...survey, deviceId: 'device:0001/x' }],
    ['an unknown role', { ...survey, role: 'ceo' }],
    ['an unknown factory', { ...survey, factory: 'maybe' }],
    ['missing answers', { ...survey, answers: undefined }],
    ['answers as an array', { ...survey, answers: ['ship', 'ship', 'money'] }],
    ['a missing answer', { ...survey, answers: { review: 'ship', backlog: 'ship' } }],
    ['a corner the trade-off does not offer', { ...survey, answers: { ...survey.answers, review: 'money' } }],
    ['an unknown corner', { ...survey, answers: { ...survey.answers, bot: 'speed' } }],
    ['an unknown trade-off', { ...survey, answers: { ...survey.answers, rollback: 'ship' } }],
    ['an unknown vote', { deviceId: 'device-0001', vote: 'maybe' }],
    ['a body with both a vote and a survey', { ...survey, vote: 'block' }],
  ])('rejects %s', (_name, body) => {
    const parsed = parseSubmission(body)
    expect(parsed._tag).toBe('Err')
    if (parsed._tag === 'Err')
      expect(parsed.message.length).toBeGreaterThan(0)
  })
})

describe('admitSubmission', () => {
  const surveySubmission = { _tag: 'Survey', response: survey } as const
  const voteSubmission = { _tag: 'Vote', response: { deviceId: 'device-0001', vote: 'block' } } as const

  it('admits each kind only while its question is open', () => {
    expect(admitSubmission({ question: 'survey' }, surveySubmission)._tag).toBe('Ok')
    expect(admitSubmission({ question: 'block' }, voteSubmission)._tag).toBe('Ok')
    expect(admitSubmission({ question: 'block' }, surveySubmission)).toEqual({ _tag: 'Err', message: 'The survey question is not open.' })
    expect(admitSubmission({ question: 'survey' }, voteSubmission)).toEqual({ _tag: 'Err', message: 'The block question is not open.' })
    expect(admitSubmission({ question: 'closed' }, voteSubmission)._tag).toBe('Err')
  })
})

describe('parseStage and readStage', () => {
  it('accepts the three questions and rejects anything else', () => {
    expect(parseStage({ question: 'block' })).toEqual({ _tag: 'Ok', value: { question: 'block' } })
    expect(parseStage({ question: 'budget' })._tag).toBe('Err')
    expect(parseStage(null)._tag).toBe('Err')
  })

  it('treats a missing or malformed stored stage as closed', () => {
    expect(readStage(null)).toEqual({ question: 'closed' })
    expect(readStage({ question: 'nope' })).toEqual({ question: 'closed' })
    expect(readStage({ question: 'survey' })).toEqual({ question: 'survey' })
  })
})

describe('checkStageKey', () => {
  it('allows anyone when no key is configured', () => {
    expect(checkStageKey('', undefined)._tag).toBe('Ok')
  })

  it('requires the configured key once set', () => {
    expect(checkStageKey('secret', 'secret')._tag).toBe('Ok')
    expect(checkStageKey('secret', undefined)._tag).toBe('Err')
    expect(checkStageKey('secret', 'wrong')._tag).toBe('Err')
  })
})

describe('summarize', () => {
  it('returns nulls, not zeros, for an empty room', () => {
    expect(summarize([], [])).toEqual({
      count: 0,
      average: null,
      points: [],
      byFactory: { runs: { count: 0, average: null }, none: { count: 0, average: null } },
      roles: { engineer: 0, staff: 0, manager: 0, founder: 0, platform: 0, other: 0 },
      votes: { count: 0, block: 0, fold: 0 },
    })
  })

  it('places each phone, averages overall and by factory group, and counts roles and votes', () => {
    const surveys: SurveyResponse[] = [
      { deviceId: 'device-a001', role: 'engineer', factory: 'yes', answers: { review: 'ship', backlog: 'ship', bot: 'money' } },
      { deviceId: 'device-b001', role: 'engineer', factory: 'small', answers: { review: 'quality', backlog: 'ship', bot: 'quality' } },
      { deviceId: 'device-c001', role: 'manager', factory: 'no', answers: { review: 'quality', backlog: 'money', bot: 'money' } },
    ]
    const votes: VoteResponse[] = [
      { deviceId: 'device-a001', vote: 'block' },
      { deviceId: 'device-b001', vote: 'fold' },
      { deviceId: 'device-c001', vote: 'fold' },
    ]
    const summary = summarize(surveys, votes)
    expect(summary.count).toBe(3)
    expect(summary.points).toEqual([
      { point: [0.667, 0, 0.333], runs: true },
      { point: [0.333, 0.667, 0], runs: true },
      { point: [0, 0.333, 0.667], runs: false },
    ])
    expect(summary.average).toEqual([0.333, 0.333, 0.333])
    expect(summary.byFactory.runs).toEqual({ count: 2, average: [0.5, 0.334, 0.167] })
    expect(summary.byFactory.none).toEqual({ count: 1, average: [0, 0.333, 0.667] })
    expect(summary.roles).toMatchObject({ engineer: 2, manager: 1, founder: 0 })
    expect(summary.votes).toEqual({ count: 3, block: 1, fold: 2 })
  })
})
