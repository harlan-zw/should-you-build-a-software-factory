/**
 * Monthly intake for the repositories and groups of an existing snapshot, from GitHub GraphQL search totals (local gh login), UTC months.
 * `--kind issue` (default) counts issues only. `--kind pr` counts pull requests from other people:
 * it excludes my own accounts, the factory's bot, and automation bots.
 *
 *   node --experimental-strip-types scripts/refresh-issue-intake.ts --base data/github/sydney-issue-intake.json \
 *     --months 2026-09,2026-10,2026-11 --out data/github/issue-intake-2026-11-30.json
 *   ... --kind pr --out data/github/pr-intake-2026-11.json
 * Print headlines for an existing file: --summary <file>
 */
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { graphqlSearchCounts, readFlags, writeNewJson } from './lib/agent-gh.ts'

interface Group { label: string, repos: string[] }
interface Month { label: string, from: string, to: string, groups: number[] }
interface Snapshot { snapshotDate: string, groups: Group[], monthly: Month[] }

/** Monthly totals, their average, and the first group's (Nuxt core) average, as slide 022 computes them. */
export function headlines(snapshot: Snapshot) {
  const totals = snapshot.monthly.map(month => ({ label: month.label, total: month.groups.reduce((sum, count) => sum + count, 0), byGroup: month.groups }))
  const average = totals.reduce((sum, month) => sum + month.total, 0) / totals.length
  const firstGroupAverage = snapshot.monthly.reduce((sum, month) => sum + month.groups[0]!, 0) / snapshot.monthly.length
  return { groups: snapshot.groups.map(group => group.label), totals, average, firstGroupAverage }
}

type Kind = 'issue' | 'pr'

/** Search qualifiers per kind. PRs drop my accounts, the factory and automation bots, so only outside work counts. */
const qualifiers: Record<Kind, string> = {
  issue: 'is:issue',
  pr: 'is:pr -author:harlan-zw -author:im-brundlefly -author:app/harlan-github-agent -author:app/github-actions -author:app/renovate -author:app/dependabot',
}

function parseKind(value: string | undefined): Kind {
  if (value === undefined || value === 'issue' || value === 'pr')
    return value ?? 'issue'
  throw new Error(`--kind must be issue or pr, got ${value}`)
}

/** GitHub search rejects queries over 256 characters. */
const maxQueryLength = 256

/**
 * Splits repos into batches whose `repo:` qualifiers fit in one search with the filter.
 * Search ORs repeated `repo:` qualifiers, so one call counts a whole batch.
 */
export function chunkRepos(repos: string[], filter: string): string[][] {
  const batches: string[][] = []
  let batch: string[] = []
  let length = filter.length
  for (const repo of repos) {
    const term = `repo:${repo} `.length
    if (batch.length && length + term > maxQueryLength) {
      batches.push(batch)
      batch = []
      length = filter.length
    }
    batch.push(repo)
    length += term
  }
  if (batch.length)
    batches.push(batch)
  return batches
}

/** Returns the label and inclusive UTC date range of a `YYYY-MM` month. */
function monthRange(month: string): Omit<Month, 'groups'> {
  const [year, index] = month.split('-').map(Number) as [number, number]
  const start = new Date(Date.UTC(year, index - 1, 1))
  const end = new Date(Date.UTC(year, index, 0))
  return {
    label: start.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }),
    from: start.toISOString().slice(0, 10),
    to: end.toISOString().slice(0, 10),
  }
}

async function main() {
  const flags = readFlags(process.argv.slice(2))
  const summaryFile = flags.get('summary')
  if (summaryFile) {
    console.log(JSON.stringify(headlines(JSON.parse(readFileSync(summaryFile, 'utf8')) as Snapshot), null, 2))
    return
  }
  const base = JSON.parse(readFileSync(flags.get('base') ?? 'data/github/sydney-issue-intake.json', 'utf8')) as Snapshot
  const months = (flags.get('months') ?? '').split(',').filter(Boolean)
  const out = flags.get('out')
  const kind = parseKind(flags.get('kind'))
  if (!months.length || !out)
    throw new Error('Pass --months YYYY-MM,... and --out <file>')

  /** Every search the snapshot needs, tagged with its month and group, so one GraphQL request can count them all. */
  const searches = months.flatMap((month, monthIndex) => {
    const range = monthRange(month)
    const filter = `${qualifiers[kind]} created:${range.from}..${range.to}`
    return base.groups.flatMap((group, groupIndex) => chunkRepos(group.repos, filter).map(repos => ({
      monthIndex,
      groupIndex,
      query: `${repos.map(repo => `repo:${repo}`).join(' ')} ${filter}`,
    })))
  })
  const counts = await graphqlSearchCounts(searches.map(search => search.query))
  const monthly: Month[] = months.map(month => ({ ...monthRange(month), groups: base.groups.map(() => 0) }))
  searches.forEach((search, index) => {
    monthly[search.monthIndex]!.groups[search.groupIndex]! += counts[index]!
    console.error(`${monthly[search.monthIndex]!.label} ${search.query}: ${counts[index]}`)
  })
  const snapshot = { snapshotDate: new Date().toISOString().slice(0, 10), fetchedAt: new Date().toISOString(), kind, query: qualifiers[kind], groups: base.groups, monthly }
  writeNewJson(out, snapshot)
  console.log(JSON.stringify(headlines(snapshot), null, 2))
}

await main()
