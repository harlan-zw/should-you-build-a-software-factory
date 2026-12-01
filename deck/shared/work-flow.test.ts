import type { FlowMonth } from './work-flow'
import { describe, expect, it } from 'vitest'
import { eraAverage, growthSince2025, merged, resolveHours, workIn } from './work-flow'

function month(name: string, values: { issues: number, prs: number, mine: number, factory?: number, outside?: number, median?: number | null }): FlowMonth {
  const stats = { count: 1, mean: 1, median: values.median ?? null }
  return {
    month: name,
    issuesOpened: values.issues,
    outsidePrsOpened: values.prs,
    merged: { mine: values.mine, factory: values.factory ?? 0, outside: values.outside ?? 0 },
    closedUnmerged: 0,
    resolveHours: { all: stats, outside: stats },
  } as FlowMonth
}

const months = [
  month('2025-03', { issues: 10, prs: 0, mine: 5, median: 4 }),
  month('2025-09', { issues: 20, prs: 10, mine: 15, median: null }),
  month('2026-02', { issues: 40, prs: 20, mine: 50 }),
  month('2026-10', { issues: 60, prs: 30, mine: 100, factory: 400, outside: 20 }),
]

describe('work flow measures', () => {
  it('adds issues and outside PRs for work in, and every author for merged', () => {
    expect(workIn(months[1]!)).toBe(30)
    expect(merged(months[3]!)).toBe(520)
  })

  it('reads a month with no resolved PRs as zero hours', () => {
    expect(resolveHours(months[0]!)).toBe(4)
    expect(resolveHours(months[1]!)).toBe(0)
  })
})

describe('eraAverage', () => {
  it('averages only the months inside the era', () => {
    expect(eraAverage('before', workIn, months)).toBe(20)
    expect(eraAverage('skills', merged, months)).toBe(50)
  })
})

describe('growthSince2025', () => {
  it('divides an era average by the 2025 average and rounds to a whole multiple', () => {
    expect(growthSince2025('skills', workIn, months)).toBe(3)
    expect(growthSince2025('factory', merged, months)).toBe(52)
  })
})
