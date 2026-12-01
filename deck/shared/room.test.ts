import type { Corner, Point, RoomDot, XY } from './room'
import { describe, expect, it } from 'vitest'
import { averagePoint, isStageRoute, leaning, percentOf, pointOf, pointToXY, spiralSlots, stackDots } from './room'

describe('pointOf', () => {
  it('gives each corner one third per answer that protects it', () => {
    expect(pointOf({ review: 'ship', backlog: 'ship', bot: 'money' })).toEqual([0.667, 0, 0.333])
    expect(pointOf({ review: 'quality', backlog: 'money', bot: 'quality' })).toEqual([0, 0.667, 0.333])
  })

  it('puts a full cycle of answers in the centre', () => {
    expect(pointOf({ review: 'ship', backlog: 'money', bot: 'quality' })).toEqual([0.333, 0.333, 0.333])
  })
})

describe('averagePoint', () => {
  it('returns null for no points', () => {
    expect(averagePoint([])).toBeNull()
  })

  it('averages each weight to three places', () => {
    expect(averagePoint([[1, 0, 0], [0, 1, 0], [0, 0.5, 0.5]])).toEqual([0.333, 0.5, 0.167])
  })
})

describe('leaning', () => {
  it('names the corner that leads', () => {
    expect(leaning([0.667, 0.333, 0])).toBe('ship')
    expect(leaning([0.2, 0.3, 0.5])).toBe('money')
  })

  it('returns null when no corner leads by the margin', () => {
    expect(leaning([0.333, 0.333, 0.333])).toBeNull()
    expect(leaning([0.4, 0.42, 0.18])).toBeNull()
  })
})

describe('pointToXY', () => {
  const corners: Record<Corner, XY> = { ship: { x: 0, y: 100 }, quality: { x: 50, y: 0 }, money: { x: 100, y: 100 } }

  it('puts a pure point on its corner', () => {
    expect(pointToXY([0, 1, 0], corners)).toEqual({ x: 50, y: 0 })
    expect(pointToXY([0, 0, 1], corners)).toEqual({ x: 100, y: 100 })
  })

  it('mixes the corners by weight', () => {
    expect(pointToXY([0.5, 0, 0.5], corners)).toEqual({ x: 50, y: 100 })
    expect(pointToXY([0.25, 0.5, 0.25], corners)).toEqual({ x: 50, y: 50 })
  })
})

describe('spiralSlots', () => {
  it('starts at the centre and fills the first ring before the second', () => {
    const slots = spiralSlots(10)
    expect(slots[0]).toEqual([0, 0])
    expect(slots.slice(1, 9).every(([x, y]) => Math.max(Math.abs(x), Math.abs(y)) === 1)).toBe(true)
    expect(Math.max(Math.abs(slots[9]![0]), Math.abs(slots[9]![1]))).toBe(2)
  })

  it('never repeats a slot and keeps earlier slots as n grows', () => {
    const slots = spiralSlots(49)
    expect(new Set(slots.map(slot => slot.join(','))).size).toBe(49)
    expect(spiralSlots(20)).toEqual(slots.slice(0, 20))
  })
})

describe('stackDots', () => {
  const at = (point: Point, runs = true): RoomDot => ({ point, runs })

  it('gives phones on the same point their own slots, in arrival order', () => {
    const { dots, largest } = stackDots([at([0.667, 0.333, 0]), at([0.333, 0.333, 0.333], false), at([0.667, 0.333, 0], false)])
    expect(largest).toBe(2)
    expect(dots.map(dot => dot.slot)).toEqual([[0, 0], [0, 0], spiralSlots(2)[1]])
    expect(dots[2]).toMatchObject({ runs: false, key: '0.667,0.333,0#1' })
  })

  it('does not move earlier dots when a new one arrives', () => {
    const first = stackDots([at([1, 0, 0]), at([1, 0, 0])]).dots
    const second = stackDots([at([1, 0, 0]), at([1, 0, 0]), at([1, 0, 0])]).dots
    expect(second.slice(0, 2)).toEqual(first)
  })

  it('handles an empty room', () => {
    expect(stackDots([])).toEqual({ dots: [], largest: 0 })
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
