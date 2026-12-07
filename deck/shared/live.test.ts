import { describe, expect, it } from 'vitest'
import {
  applyLiveReaction,
  applyLiveSlide,
  computeCrowdSurge,
  createInitialLiveState,
  formatShortHost,
  MAX_RECENT_REACTIONS,
  parseLiveReactionBody,
  parseLiveSlideBody,
  RECENT_WINDOW_MS,
  SURGE_WINDOW_MS,
} from './live'

describe('live sync & reactions core', () => {
  it('parses valid slide positions and rejects out-of-range payloads', () => {
    expect(parseLiveSlideBody({ index: 12, click: 1 })).toEqual({ _tag: 'Ok', value: { index: 12, click: 1 } })
    expect(parseLiveSlideBody({ index: 1 })).toEqual({ _tag: 'Ok', value: { index: 1, click: 0 } })
    expect(parseLiveSlideBody({ index: 0, click: 0 })._tag).toBe('Err')
    expect(parseLiveSlideBody({ index: 1, click: -1 })._tag).toBe('Err')
    expect(parseLiveSlideBody('bad')._tag).toBe('Err')
  })

  it('parses valid reactions and rejects unknown emojis', () => {
    expect(parseLiveReactionBody({ emoji: 'fire', slide: 7, deviceId: 'phone-1234' })).toEqual({
      _tag: 'Ok',
      value: { emoji: 'fire', slide: 7, deviceId: 'phone-1234' },
    })
    expect(parseLiveReactionBody({ emoji: 'poop', slide: 7 })._tag).toBe('Err')
    expect(parseLiveReactionBody({ emoji: 'laugh', slide: 0 })._tag).toBe('Err')
  })

  it('accumulates reaction counts and prunes old bursts', () => {
    const t0 = 1_700_000_000_000
    let state = createInitialLiveState(t0)
    state = applyLiveSlide(state, 7, 1, t0 + 100)
    expect(state.position).toEqual({ index: 7, click: 1, updatedAt: t0 + 100 })

    state = applyLiveReaction(state, { id: 'r1', emoji: 'laugh', slide: 7, at: t0 + 200 })
    state = applyLiveReaction(state, { id: 'r2', emoji: 'laugh', slide: 7, at: t0 + 500 })
    expect(state.reactions.laugh).toBe(2)
    expect(state.slideReactions[7]).toBe(2)
    expect(state.recent).toHaveLength(2)

    // After the recent window expires, totals stay intact while floating bursts clear.
    state = applyLiveSlide(state, 8, 0, t0 + RECENT_WINDOW_MS + 1000)
    expect(state.reactions.laugh).toBe(2)
    expect(state.recent).toHaveLength(0)
  })

  it('caps recent bursts at MAX_RECENT_REACTIONS', () => {
    const t0 = 1_700_000_000_000
    let state = createInitialLiveState(t0)
    for (let i = 0; i < MAX_RECENT_REACTIONS + 10; i++)
      state = applyLiveReaction(state, { id: `r${i}`, emoji: 'fire', slide: 1, at: t0 + i * 10 })
    expect(state.reactions.fire).toBe(MAX_RECENT_REACTIONS + 10)
    expect(state.recent).toHaveLength(MAX_RECENT_REACTIONS)
  })

  it('detects calm, warm, surge, and overload crowd excitement levels', () => {
    const t0 = 1_700_000_000_000
    expect(computeCrowdSurge([], t0)).toEqual({ count: 0, level: 'calm', dominant: null })

    const warm = [
      { id: '1', emoji: 'ship' as const, slide: 4, at: t0 - 500 },
      { id: '2', emoji: 'ship' as const, slide: 4, at: t0 - 200 },
      { id: 'old', emoji: 'bot' as const, slide: 4, at: t0 - SURGE_WINDOW_MS - 100 },
    ]
    expect(computeCrowdSurge(warm, t0)).toEqual({ count: 2, level: 'warm', dominant: 'ship' })

    const surge = Array.from({ length: 6 }, (_, i) => ({
      id: `s${i}`,
      emoji: (i < 4 ? 'bot' : 'fire') as 'bot' | 'fire',
      slide: 12,
      at: t0 - i * 300,
    }))
    expect(computeCrowdSurge(surge, t0)).toEqual({ count: 6, level: 'surge', dominant: 'bot' })

    const overload = Array.from({ length: 14 }, (_, i) => ({
      id: `o${i}`,
      emoji: 'fire' as const,
      slide: 38,
      at: t0 - i * 200,
    }))
    expect(computeCrowdSurge(overload, t0)).toEqual({ count: 14, level: 'overload', dominant: 'fire' })
  })

  it('formats short display URLs cleanly', () => {
    expect(formatShortHost('https://software-factory.harlanzw.com/live/')).toBe('software-factory.harlanzw.com/live')
  })
})
