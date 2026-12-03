import type { FlowMonth } from './work-flow'
import { describe, expect, it } from 'vitest'
import { eraAverage, growthSince2025, issues, leadTimeHours, prsCreated } from './work-flow'

function month(name: string, values: { issues: number, prs: number, median?: number | null }): FlowMonth {
  const stats = { count: 1, mean: 1, median: values.median ?? null }
  return {
    month: name,
    issuesOpened: values.issues,
    outsidePrsOpened: 0,
    prsOpened: values.prs,
    merged: { mine: 0, factory: 0, outside: 0 },
    closedUnmerged: 0,
    resolveHours: { all: stats, outside: stats },
  } as FlowMonth
}

const months = [
  month('2025-03', { issues: 10, prs: 5, median: 4 }),
  month('2025-09', { issues: 30, prs: 15, median: null }),
  month('2026-02', { issues: 60, prs: 50 }),
  month('2026-10', { issues: 90, prs: 520 }),
]

describe('work flow measures', () => {
  it('reads issues and PRs created from each month', () => {
    expect(issues(months[1]!)).toBe(30)
    expect(prsCreated(months[3]!)).toBe(520)
  })

  it('reads a month with no closed PRs as zero lead time', () => {
    expect(leadTimeHours(months[0]!)).toBe(4)
    expect(leadTimeHours(months[1]!)).toBe(0)
  })
})

describe('eraAverage', () => {
  it('averages only the months inside the era', () => {
    expect(eraAverage('before', issues, months)).toBe(20)
    expect(eraAverage('skills', prsCreated, months)).toBe(50)
  })
})

describe('growthSince2025', () => {
  it('divides an era average by the 2025 average and rounds to a whole multiple', () => {
    expect(growthSince2025('skills', issues, months)).toBe(3)
    expect(growthSince2025('factory', prsCreated, months)).toBe(52)
  })
})
