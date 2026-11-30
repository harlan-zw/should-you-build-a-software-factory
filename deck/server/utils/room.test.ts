import type { Split } from '../../shared/room'
import type { BudgetResponse, VoteResponse } from './room'
import { describe, expect, it } from 'vitest'
import { admitSubmission, checkStageKey, parseStage, parseSubmission, readStage, summarize } from './room'

const split: Split = { review: 40, repair: 20, live: 20, issue: 10, hold: 10 }
const budget: BudgetResponse = { deviceId: 'device-0001', role: 'engineer', factory: 'yes', split }

describe('parseSubmission', () => {
  it('parses a budget response', () => {
    expect(parseSubmission(budget)).toEqual({ _tag: 'Ok', value: { _tag: 'Budget', response: budget } })
  })

  it('parses a vote', () => {
    expect(parseSubmission({ deviceId: 'device-0001', vote: 'fold' }))
      .toEqual({ _tag: 'Ok', value: { _tag: 'Vote', response: { deviceId: 'device-0001', vote: 'fold' } } })
  })

  it.each([
    ['a non-object body', 'hello'],
    ['an array body', [budget]],
    ['a missing deviceId', { ...budget, deviceId: undefined }],
    ['a short deviceId', { ...budget, deviceId: 'abc' }],
    ['a deviceId with a separator', { ...budget, deviceId: 'device:0001/x' }],
    ['an unknown role', { ...budget, role: 'ceo' }],
    ['an unknown factory', { ...budget, factory: 'maybe' }],
    ['a split that sums to 99', { ...budget, split: { ...split, hold: 9 } }],
    ['a fractional percent', { ...budget, split: { ...split, review: 39.5, hold: 10.5 } }],
    ['a negative percent', { ...budget, split: { ...split, review: 60, hold: -10 } }],
    ['a percent as a string', { ...budget, split: { ...split, review: '40' } }],
    ['a missing bucket', { ...budget, split: { review: 60, repair: 20, live: 20, issue: 0 } }],
    ['an unknown bucket', { ...budget, split: { ...split, tips: 0 } }],
    ['an unknown vote', { deviceId: 'device-0001', vote: 'maybe' }],
    ['a body with both a vote and a budget', { ...budget, vote: 'block' }],
  ])('rejects %s', (_name, body) => {
    const parsed = parseSubmission(body)
    expect(parsed._tag).toBe('Err')
    if (parsed._tag === 'Err')
      expect(parsed.message.length).toBeGreaterThan(0)
  })
})

describe('admitSubmission', () => {
  const budgetSubmission = { _tag: 'Budget', response: budget } as const
  const voteSubmission = { _tag: 'Vote', response: { deviceId: 'device-0001', vote: 'block' } } as const

  it('admits each kind only while its question is open', () => {
    expect(admitSubmission({ question: 'budget' }, budgetSubmission)._tag).toBe('Ok')
    expect(admitSubmission({ question: 'block' }, voteSubmission)._tag).toBe('Ok')
    expect(admitSubmission({ question: 'block' }, budgetSubmission)).toEqual({ _tag: 'Err', message: 'The budget question is not open.' })
    expect(admitSubmission({ question: 'budget' }, voteSubmission)).toEqual({ _tag: 'Err', message: 'The block question is not open.' })
    expect(admitSubmission({ question: 'closed' }, voteSubmission)._tag).toBe('Err')
  })
})

describe('parseStage and readStage', () => {
  it('accepts the three questions and rejects anything else', () => {
    expect(parseStage({ question: 'block' })).toEqual({ _tag: 'Ok', value: { question: 'block' } })
    expect(parseStage({ question: 'open' })._tag).toBe('Err')
    expect(parseStage(null)._tag).toBe('Err')
  })

  it('treats a missing or malformed stored stage as closed', () => {
    expect(readStage(null)).toEqual({ question: 'closed' })
    expect(readStage({ question: 'nope' })).toEqual({ question: 'closed' })
    expect(readStage({ question: 'budget' })).toEqual({ question: 'budget' })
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
      split: null,
      byFactory: { runs: { count: 0, split: null }, none: { count: 0, split: null } },
      roles: { engineer: 0, staff: 0, manager: 0, founder: 0, platform: 0, other: 0 },
      votes: { count: 0, block: 0, fold: 0 },
    })
  })

  it('averages splits overall and by factory group, and counts roles and votes', () => {
    const budgets: BudgetResponse[] = [
      { deviceId: 'device-a001', role: 'engineer', factory: 'yes', split: { review: 60, repair: 20, live: 10, issue: 10, hold: 0 } },
      { deviceId: 'device-b001', role: 'engineer', factory: 'small', split: { review: 40, repair: 20, live: 30, issue: 10, hold: 0 } },
      { deviceId: 'device-c001', role: 'manager', factory: 'no', split: { review: 10, repair: 10, live: 10, issue: 10, hold: 60 } },
    ]
    const votes: VoteResponse[] = [
      { deviceId: 'device-a001', vote: 'block' },
      { deviceId: 'device-b001', vote: 'fold' },
      { deviceId: 'device-c001', vote: 'fold' },
    ]
    const summary = summarize(budgets, votes)
    expect(summary.count).toBe(3)
    expect(summary.split).toEqual({ review: 37, repair: 17, live: 16, issue: 10, hold: 20 })
    expect(summary.byFactory.runs).toEqual({ count: 2, split: { review: 50, repair: 20, live: 20, issue: 10, hold: 0 } })
    expect(summary.byFactory.none).toEqual({ count: 1, split: { review: 10, repair: 10, live: 10, issue: 10, hold: 60 } })
    expect(summary.roles).toMatchObject({ engineer: 2, manager: 1, founder: 0 })
    expect(summary.votes).toEqual({ count: 3, block: 1, fold: 2 })
  })
})
