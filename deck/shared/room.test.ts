import type { Split } from './room'
import { describe, expect, it } from 'vitest'
import { BUCKET_IDS, EVEN_SPLIT, isStageRoute, percentOf, rebalance, roundSplit } from './room'

const sum = (split: Split) => BUCKET_IDS.reduce((total, id) => total + split[id], 0)

describe('roundSplit', () => {
  it('rounds weights to whole percents that sum to 100', () => {
    const split = roundSplit({ review: 1, repair: 1, live: 1, issue: 0, hold: 0 })
    expect(split).toEqual({ review: 34, repair: 33, live: 33, issue: 0, hold: 0 })
  })

  it('splits evenly when every weight is zero', () => {
    expect(roundSplit({ review: 0, repair: 0, live: 0, issue: 0, hold: 0 })).toEqual(EVEN_SPLIT)
    expect(EVEN_SPLIT).toEqual({ review: 20, repair: 20, live: 20, issue: 20, hold: 20 })
  })
})

describe('rebalance', () => {
  it('moves the other buckets in proportion and keeps the sum at 100', () => {
    const start: Split = { review: 40, repair: 20, live: 20, issue: 10, hold: 10 }
    const next = rebalance(start, 'review', 70)
    expect(next).toEqual({ review: 70, repair: 10, live: 10, issue: 5, hold: 5 })
  })

  it('shares the rest evenly when the other buckets are all zero', () => {
    const start: Split = { review: 100, repair: 0, live: 0, issue: 0, hold: 0 }
    expect(rebalance(start, 'review', 60)).toEqual({ review: 60, repair: 10, live: 10, issue: 10, hold: 10 })
  })

  it('zeroes the others when one bucket takes 100', () => {
    expect(rebalance(EVEN_SPLIT, 'hold', 100)).toEqual({ review: 0, repair: 0, live: 0, issue: 0, hold: 100 })
  })

  it.each([[-5, 0], [140, 100], [33.6, 34], [Number.NaN, 20]])('clamps and rounds %s to %s', (value, expected) => {
    const next = rebalance(EVEN_SPLIT, 'live', value)
    expect(next.live).toBe(expected)
    expect(sum(next)).toBe(100)
  })

  it('always sums to 100 across uneven moves', () => {
    let split: Split = EVEN_SPLIT
    for (const [bucket, value] of [['review', 37], ['repair', 13], ['live', 71], ['issue', 3], ['hold', 99], ['review', 1]] as const) {
      split = rebalance(split, bucket, value)
      expect(split[bucket]).toBe(value)
      expect(sum(split)).toBe(100)
    }
  })
})

describe('isStageRoute', () => {
  it.each([['/14', true], ['/14/', true], ['/presenter/14', false], ['/overview', false], ['/room', false], ['/', false]])('%s is a stage route: %s', (path, expected) => {
    expect(isStageRoute(path)).toBe(expected)
  })
})

describe('percentOf', () => {
  it('rounds to a whole percent and returns null for no total', () => {
    expect(percentOf(1, 3)).toBe(33)
    expect(percentOf(2, 3)).toBe(67)
    expect(percentOf(0, 0)).toBeNull()
  })
})
