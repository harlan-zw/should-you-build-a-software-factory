/**
 * Room console vocabulary, shared by the phone page, the stage components,
 * and the server. Pure data and pure functions only.
 */

export const ROLES = [
  { id: 'engineer', label: 'Engineer' },
  { id: 'staff', label: 'Staff+ engineer' },
  { id: 'manager', label: 'Eng manager' },
  { id: 'founder', label: 'Founder / CTO' },
  { id: 'platform', label: 'Platform / AI team' },
  { id: 'other', label: 'Other' },
] as const

export const FACTORIES = [
  { id: 'yes', label: 'Yes' },
  { id: 'small', label: 'A small one' },
  { id: 'no', label: 'Not yet' },
] as const

/**
 * The three corners of the trade-off triangle: fast, good, cheap. Each
 * corner is what you protect. A Point's weights follow this order.
 */
export const CORNERS = [
  { id: 'ship', label: 'Ship time' },
  { id: 'quality', label: 'Code quality' },
  { id: 'money', label: 'Money' },
] as const

/**
 * One either-or question per pair of corners. Each answer adds one point to
 * the corner it protects, so a corner scores 0, 1 or 2 out of 3.
 */
export const TRADEOFFS = [
  {
    id: 'review',
    prompt: 'A PR is ready, but nobody has reviewed it.',
    options: [
      { corner: 'ship', label: 'Ship it now' },
      { corner: 'quality', label: 'Wait for review' },
    ],
  },
  {
    id: 'backlog',
    prompt: 'Your agents could clear the backlog twice as fast, for twice the bill.',
    options: [
      { corner: 'ship', label: 'Pay for speed' },
      { corner: 'money', label: 'Keep the bill' },
    ],
  },
  {
    id: 'bot',
    prompt: 'A review bot costs money every month. It mostly finds minor bugs.',
    options: [
      { corner: 'quality', label: 'Keep it' },
      { corner: 'money', label: 'Cancel it' },
    ],
  },
] as const

export const VOTES = [
  { id: 'block', label: 'Block the merge' },
  { id: 'fold', label: 'Fold it, non-blocking' },
] as const

export const QUESTIONS = ['survey', 'block', 'closed'] as const

export type Role = typeof ROLES[number]['id']
export type Factory = typeof FACTORIES[number]['id']
export type Corner = typeof CORNERS[number]['id']
export type Tradeoff = typeof TRADEOFFS[number]
export type TradeoffId = Tradeoff['id']
export type Vote = typeof VOTES[number]['id']
export type Question = typeof QUESTIONS[number]

/** For each trade-off, the corner the answer protects. */
export type Answers = { [T in Tradeoff as T['id']]: T['options'][number]['corner'] }

/** Barycentric weights for Ship time, Code quality and Money, in that order. They sum to 1. */
export type Point = [ship: number, quality: number, money: number]

/** One phone on the triangle. `runs` is true for "Yes" and "A small one". */
export interface RoomDot { point: Point, runs: boolean }

export interface Stage { question: Question }

export interface PointGroup {
  count: number
  /** Mean point of the group. Null when the group is empty. */
  average: Point | null
}

export interface RoomSummary {
  count: number
  average: Point | null
  /** One dot per phone, in the order the phones first answered. */
  points: RoomDot[]
  byFactory: { runs: PointGroup, none: PointGroup }
  roles: Record<Role, number>
  votes: { count: number, block: number, fold: number }
}

export interface RoomState {
  stage: Stage
  summary: RoomSummary
}

export const CORNER_IDS: readonly Corner[] = CORNERS.map(corner => corner.id)
export const TRADEOFF_IDS: readonly TradeoffId[] = TRADEOFFS.map(tradeoff => tradeoff.id)

const round3 = (value: number) => Math.round(value * 1000) / 1000

/** One point per answer to the corner it protects, as weights that sum to 1. */
export function pointOf(answers: Answers): Point {
  const scores = CORNER_IDS.map(id => TRADEOFF_IDS.filter(tradeoff => answers[tradeoff] === id).length)
  const total = scores.reduce((sum, score) => sum + score, 0)
  const [ship, quality, money] = scores.map(score => round3(score / total))
  return [ship!, quality!, money!]
}

/** Mean of the points, to three places. Null when there are none. */
export function averagePoint(points: readonly Point[]): Point | null {
  if (!points.length)
    return null
  const mean = (index: 0 | 1 | 2) => round3(points.reduce((sum, point) => sum + point[index], 0) / points.length)
  return [mean(0), mean(1), mean(2)]
}

/** The corner a point leans toward, or null when no corner leads by `margin`. */
export function leaning(point: Point, margin = 0.05): Corner | null {
  const order = CORNER_IDS
    .map((id, index) => ({ id, weight: point[index as 0 | 1 | 2] }))
    .sort((a, b) => b.weight - a.weight)
  return order[0]!.weight - order[1]!.weight >= margin ? order[0]!.id : null
}

export function cornerLabel(corner: Corner): string {
  return CORNERS.find(item => item.id === corner)!.label
}

export interface XY { x: number, y: number }

/** Places a barycentric point between the three corner positions. */
export function pointToXY(point: Point, corners: Record<Corner, XY>): XY {
  const [ship, quality, money] = point
  return {
    x: ship * corners.ship.x + quality * corners.quality.x + money * corners.money.x,
    y: ship * corners.ship.y + quality * corners.quality.y + money * corners.money.y,
  }
}

/**
 * Grid offsets in a square spiral around (0, 0). Slot `i` is the same for
 * every `n`, so a stack grows outward and never reshuffles.
 */
export function spiralSlots(n: number): Array<[number, number]> {
  const slots: Array<[number, number]> = []
  if (n > 0)
    slots.push([0, 0])
  for (let ring = 1; slots.length < n; ring++) {
    const cells: Array<[number, number]> = []
    for (let x = -ring; x <= ring; x++) {
      for (let y = -ring; y <= ring; y++) {
        if (Math.max(Math.abs(x), Math.abs(y)) === ring)
          cells.push([x, y])
      }
    }
    // Clockwise from straight up, so each ring fills evenly around the centre.
    const angle = ([x, y]: [number, number]) => (Math.atan2(x, -y) + 2 * Math.PI) % (2 * Math.PI)
    cells.sort((a, b) => angle(a) - angle(b))
    slots.push(...cells.slice(0, n - slots.length))
  }
  return slots
}

export interface StackedDot extends RoomDot {
  /** Grid offset from the dot's point, in cells. */
  slot: [number, number]
  /** Stable key: the point plus the dot's place in its stack. */
  key: string
}

/**
 * Three either-or answers allow only seven points, so phones share points.
 * Each phone gets its own slot in a spiral stack around its point, in
 * arrival order, so a new answer never moves an earlier dot.
 */
export function stackDots(dots: readonly RoomDot[]): { dots: StackedDot[], largest: number } {
  const stacks = new Map<string, number>()
  const placed = dots.map((dot) => {
    const id = dot.point.join(',')
    const index = stacks.get(id) ?? 0
    stacks.set(id, index + 1)
    return { ...dot, index, key: `${id}#${index}` }
  })
  const largest = Math.max(0, ...stacks.values())
  const slots = spiralSlots(largest)
  return {
    dots: placed.map(({ index, ...dot }) => ({ ...dot, slot: slots[index]! })),
    largest,
  }
}

/**
 * Only the audience-facing slide route (`/12`) may open a question. The
 * presenter view and the overview mount slides too, and must not.
 */
export function isStageRoute(path: string): boolean {
  return /^\/\d+\/?$/.test(path)
}

/** Whole percent of a count, or null when there is nothing to divide. */
export function percentOf(part: number, total: number): number | null {
  return total > 0 ? Math.round(part / total * 100) : null
}
