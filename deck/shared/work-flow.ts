import flow from '../../data/github/pr-flow-2026-11.json'

/** One month of work in and work out, from data/github/pr-flow-2026-11.json. */
export type FlowMonth = typeof flow.months[number]

export const flowMonths: FlowMonth[] = flow.months

/** The talk's three eras. The factory's average starts in its first full month, September 2026. */
export const eras = {
  before: { from: '2025-01', to: '2025-12' },
  skills: { from: '2026-01', to: '2026-07' },
  factory: { from: '2026-09', to: '2026-11' },
} as const

export type Era = keyof typeof eras

/** Issues other people opened. My own and factory-opened issues (scheduled jobs and pulld state issues) do not count. */
export const issues = (month: FlowMonth) => month.issuesOpened
/** Every PR opened, by me, the factory or other people. Automation bots do not count. */
export const prsCreated = (month: FlowMonth) => month.prsOpened
/** Lead time: median hours from a PR opening to its merge or close, for PRs closed that month. */
export const leadTimeHours = (month: FlowMonth) => month.resolveHours.all.median ?? 0

/** The monthly average of a measure across one era. */
export function eraAverage(era: Era, measure: (month: FlowMonth) => number, months: FlowMonth[] = flowMonths) {
  const { from, to } = eras[era]
  const span = months.filter(month => month.month >= from && month.month <= to)
  return span.reduce((sum, month) => sum + measure(month), 0) / span.length
}

/** How many times larger an era's monthly average is than 2025's, rounded to a whole number. */
export function growthSince2025(era: Era, measure: (month: FlowMonth) => number, months: FlowMonth[] = flowMonths) {
  return Math.round(eraAverage(era, measure, months) / eraAverage('before', measure, months))
}
