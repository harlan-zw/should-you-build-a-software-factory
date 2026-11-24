export interface DeckPositionInput {
  index: unknown
  click: unknown
}

export interface DeckPosition {
  index: number
  click: number
}

export interface ChannelMessage {
  _tag: 'goto'
  position: DeckPosition
}

export interface DeckRouteDecision {
  _tag: 'Keep' | 'Replace'
  position: DeckPosition
}

export function normalizeDeckPosition(
  raw: DeckPositionInput,
  total: number,
  clicksAt: (index: number) => number,
): DeckPosition {
  const index = clamp(parseDeckCoordinate(raw.index, 1), 1, total)
  const click = clamp(parseDeckCoordinate(raw.click, 0), 0, clicksAt(index))
  return { index, click }
}

export function parseDeckCoordinate(value: unknown, fallback: number) {
  const parsed = parseCoordinate(value)
  return parsed._tag === 'Ok' ? parsed.value : fallback
}

export function resolveDeckRoute(raw: DeckPositionInput, total: number, clicksAt: (index: number) => number): DeckRouteDecision {
  const position = normalizeDeckPosition(raw, total, clicksAt)
  const index = parseCoordinate(raw.index)
  const click = parseCoordinate(raw.click)
  const canonicalIndex = index._tag === 'Ok' && index.value === position.index && raw.index === String(position.index)
  const canonicalClick = position.click === 0
    ? raw.click === undefined
    : click._tag === 'Ok' && click.value === position.click && raw.click === String(position.click)
  return { _tag: canonicalIndex && canonicalClick ? 'Keep' : 'Replace', position }
}

export function parseChannelMessage(value: unknown): { _tag: 'Ok', message: ChannelMessage } | { _tag: 'Err', reason: 'invalid-channel-message' } {
  if (!isRecord(value) || value._tag !== 'goto' || !isRecord(value.position))
    return { _tag: 'Err', reason: 'invalid-channel-message' }
  const index = parseChannelCoordinate(value.position.index)
  const click = parseChannelCoordinate(value.position.click)
  if (index._tag === 'Err' || click._tag === 'Err' || index.value < 1 || click.value < 0)
    return { _tag: 'Err', reason: 'invalid-channel-message' }
  return { _tag: 'Ok', message: { _tag: 'goto', position: { index: index.value, click: click.value } } }
}

function parseChannelCoordinate(value: unknown): { _tag: 'Ok', value: number } | { _tag: 'Err' } {
  return typeof value === 'number' ? parseCoordinate(value) : { _tag: 'Err' }
}

function parseCoordinate(value: unknown): { _tag: 'Ok', value: number } | { _tag: 'Err' } {
  if (typeof value !== 'string' && typeof value !== 'number')
    return { _tag: 'Err' }
  const coordinate = Number(value)
  return Number.isFinite(coordinate) && Number.isInteger(coordinate)
    ? { _tag: 'Ok', value: coordinate }
    : { _tag: 'Err' }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
