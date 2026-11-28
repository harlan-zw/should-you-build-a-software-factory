import { describe, expect, it } from 'vitest'
import { normalizeDeckPosition, parseChannelMessage, resolveDeckRoute } from './navigation'

describe('normalizeDeckPosition', () => {
  it.each([
    ['fractional slide', { index: '1.5', click: '0' }, { index: 1, click: 0 }],
    ['negative slide', { index: '-1', click: '0' }, { index: 1, click: 0 }],
    ['non-finite slide', { index: 'Infinity', click: '0' }, { index: 1, click: 0 }],
    ['fractional click', { index: '2', click: '1.5' }, { index: 2, click: 0 }],
    ['negative click', { index: '2', click: '-1' }, { index: 2, click: 0 }],
    ['non-finite click', { index: '2', click: 'NaN' }, { index: 2, click: 0 }],
  ])('normalizes %s', (_name, raw, expected) => {
    expect(normalizeDeckPosition(raw, 3, () => 2)).toEqual(expected)
  })

  it('keeps legitimate navigation and clamps distant slides', () => {
    expect(normalizeDeckPosition({ index: '2', click: '1' }, 3, () => 2)).toEqual({ index: 2, click: 1 })
    expect(normalizeDeckPosition({ index: '999', click: '0' }, 3, () => 2)).toEqual({ index: 3, click: 0 })
  })
})

describe('resolveDeckRoute', () => {
  it.each([
    [{ index: '1.5', click: '0' }, { index: 1, click: 0 }],
    [{ index: '1', click: 'NaN' }, { index: 1, click: 0 }],
    [{ index: ['1', '2'], click: '0' }, { index: 1, click: 0 }],
  ])('replaces an invalid coordinate with its canonical position', (raw, position) => {
    expect(resolveDeckRoute(raw, 3, () => 2)).toEqual({ _tag: 'Replace', position })
  })

  it('keeps a canonical route', () => {
    expect(resolveDeckRoute({ index: '2', click: '1' }, 3, () => 2)).toEqual({ _tag: 'Keep', position: { index: 2, click: 1 } })
  })
})

describe('parseChannelMessage', () => {
  it.each([null, {}, { _tag: 'goto' }, { _tag: 'goto', position: null }, { _tag: 'goto', position: { index: '1', click: 0 } }])('ignores malformed channel payloads', (payload) => {
    expect(parseChannelMessage(payload)).toEqual({ _tag: 'Err', reason: 'invalid-channel-message' })
  })

  it('parses a valid navigation payload', () => {
    expect(parseChannelMessage({ _tag: 'goto', position: { index: 2, click: 1 } })).toEqual({ _tag: 'Ok', message: { _tag: 'goto', position: { index: 2, click: 1 } } })
  })
})
