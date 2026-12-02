/**
 * Merged PRs across everything I maintain, everyone but automation bots, public and private.
 * GitHub GraphQL search counts with the local `gh` login; counts only, no titles or authors.
 * Includes the 2025 monthly average, each month since the factory started, and each week from
 * 5 January 2026 (the first Monday), so the chart shows the year before and after the factory.
 * The factory's own account is counted alongside; until September 2026 the factory opened PRs
 * as harlan-zw, so "all" includes much of its work.
 *
 *   node --experimental-strip-types scripts/count-merges.ts --out data/github/merges-2026-12-02.json
 */
import process from 'node:process'
import { graphqlSearchCounts, readFlags, writeNewJson } from './lib/agent-gh.ts'

const scopes = [
  'user:harlan-zw',
  'org:skilld-dev',
  'repo:nuxt-modules/og-image repo:nuxt-modules/robots repo:nuxt-modules/sitemap repo:unjs/unhead repo:nuxt/scripts',
]
const automationBots = '-author:app/renovate -author:app/dependabot -author:app/github-actions'
const factory = 'author:app/harlan-github-agent'

const day = (date: Date) => date.toISOString().slice(0, 10)

/** Calendar months from August to November 2026, plus 2025 as one twelve-month range. */
const months = [
  { key: '2025', range: '2025-01-01..2025-12-31', months: 12 },
  ...['2026-08', '2026-09', '2026-10', '2026-11'].map((month) => {
    const [year, index] = month.split('-').map(Number) as [number, number]
    return { key: month, range: `${month}-01..${day(new Date(Date.UTC(year, index, 0)))}`, months: 1 }
  }),
]

/** Seven-day weeks from a start date; the last one is short. */
export function weeks(from: string, untilExclusive: string) {
  const out: { from: string, range: string }[] = []
  const end = Date.parse(`${untilExclusive}T00:00:00Z`)
  for (let start = Date.parse(`${from}T00:00:00Z`); start < end; start += 7 * 86_400_000) {
    const last = Math.min(start + 6 * 86_400_000, end - 86_400_000)
    out.push({ from: day(new Date(start)), range: `${day(new Date(start))}..${day(new Date(last))}` })
  }
  return out
}

async function main() {
  const out = readFlags(process.argv.slice(2)).get('out')
  if (!out)
    throw new Error('Pass --out <file>')
  const windows = weeks('2026-01-05', '2026-11-30')
  const monthQueries = months.flatMap(month => [automationBots, factory].flatMap(author => scopes.map(scope => `${scope} is:pr is:merged ${author} merged:${month.range}`)))
  const weekQueries = windows.flatMap(week => scopes.map(scope => `${scope} is:pr is:merged ${automationBots} merged:${week.range}`))
  const counts = await graphqlSearchCounts([...monthQueries, ...weekQueries])
  const sum = (start: number) => counts.slice(start, start + scopes.length).reduce((total, count) => total + count, 0)

  const perMonth = months.map((month, index) => {
    const base = index * scopes.length * 2
    return { month: month.key, range: month.range, merged: Math.round(sum(base) / month.months), factoryAccount: Math.round(sum(base + scopes.length) / month.months) }
  })
  const perWeek = windows.map((week, index) => ({ from: week.from, range: week.range, merged: sum(monthQueries.length + index * scopes.length) }))
  writeNewJson(out, {
    snapshotDate: new Date().toISOString().slice(0, 10),
    scope: 'Merged PRs in my repositories (public and private), skilld-dev, nuxt-modules og-image, robots and sitemap, unjs/unhead and nuxt/scripts. Everyone but automation bots. 2025 is a monthly average.',
    months: perMonth,
    weeks: perWeek,
  })
  console.log(JSON.stringify({ perMonth, perWeek }, null, 2))
}

if (import.meta.url === `file://${process.argv[1]}`)
  await main()
