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

export const BUCKETS = [
  { id: 'review', label: 'Review before merge', detail: 'An agent checks every PR' },
  { id: 'repair', label: 'Repair', detail: 'An agent fixes what Review found' },
  { id: 'live', label: 'Live fixes', detail: 'Monitors catch bugs in production and open fixes' },
  { id: 'issue', label: 'Issue work', detail: 'Agents pick up the issue queue' },
  { id: 'hold', label: 'Don\'t spend', detail: 'Keep the money' },
] as const

export const VOTES = [
  { id: 'block', label: 'Block the merge' },
  { id: 'fold', label: 'Fold it, non-blocking' },
] as const

export const QUESTIONS = ['budget', 'block', 'closed'] as const

export type Role = typeof ROLES[number]['id']
export type Factory = typeof FACTORIES[number]['id']
export type Bucket = typeof BUCKETS[number]['id']
export type Vote = typeof VOTES[number]['id']
export type Question = typeof QUESTIONS[number]

/** Whole percents per bucket. Every Split sums to exactly 100. */
export type Split = Record<Bucket, number>

export interface Stage { question: Question }

export interface SplitGroup {
  count: number
  /** Average split, rounded so it still sums to 100. Null when the group is empty. */
  split: Split | null
}

export interface RoomSummary {
  count: number
  split: Split | null
  byFactory: { runs: SplitGroup, none: SplitGroup }
  roles: Record<Role, number>
  votes: { count: number, block: number, fold: number }
}

export interface RoomState {
  stage: Stage
  summary: RoomSummary
}

export const BUCKET_IDS: readonly Bucket[] = BUCKETS.map(bucket => bucket.id)

export const EVEN_SPLIT: Split = roundSplit({ review: 1, repair: 1, live: 1, issue: 1, hold: 1 })

/**
 * Turns non-negative weights into whole percents that sum to 100, by the
 * largest remainder method. All-zero weights give an even split.
 */
export function roundSplit(weights: Record<Bucket, number>): Split {
  const total = BUCKET_IDS.reduce((sum, id) => sum + Math.max(0, weights[id]), 0)
  const shares = BUCKET_IDS.map(id => total > 0 ? Math.max(0, weights[id]) / total * 100 : 100 / BUCKET_IDS.length)
  return Object.fromEntries(distribute(shares, 100).map((value, index) => [BUCKET_IDS[index], value])) as Split
}

/**
 * Sets one bucket and moves the others in proportion to their current
 * values, so the split still sums to 100. When every other bucket is at 0,
 * they share the rest evenly.
 */
export function rebalance(split: Split, bucket: Bucket, value: number): Split {
  const target = Math.min(100, Math.max(0, Math.round(Number.isFinite(value) ? value : split[bucket])))
  const others = BUCKET_IDS.filter(id => id !== bucket)
  const otherTotal = others.reduce((sum, id) => sum + split[id], 0)
  const shares = others.map(id => (otherTotal > 0 ? split[id] / otherTotal : 1 / others.length) * (100 - target))
  const parts = distribute(shares, 100 - target)
  const next = { ...split, [bucket]: target }
  others.forEach((id, index) => {
    next[id] = parts[index]!
  })
  return next
}

/** Floors each share, then hands the leftover units to the largest remainders. */
function distribute(shares: number[], total: number): number[] {
  const floors = shares.map(share => Math.floor(share))
  let left = total - floors.reduce((sum, value) => sum + value, 0)
  const order = shares
    .map((share, index) => ({ index, remainder: share - Math.floor(share) }))
    .sort((a, b) => b.remainder - a.remainder || a.index - b.index)
  for (const { index } of order) {
    if (left <= 0)
      break
    floors[index]! += 1
    left -= 1
  }
  return floors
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
