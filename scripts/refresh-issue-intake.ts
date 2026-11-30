/**
 * Monthly issue intake for the repositories and groups of an existing snapshot.
 * Counts come from GitHub issue search totals (issues only, no pull requests), UTC months.
 *
 *   node --experimental-strip-types scripts/refresh-issue-intake.ts --base data/github/sydney-issue-intake.json \
 *     --months 2026-09,2026-10,2026-11 --out data/github/issue-intake-2026-11-30.json
 * Print headlines for an existing file: --summary <file>
 */
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { readFlags, searchCount, writeNewJson } from './lib/agent-gh.ts'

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
  if (!months.length || !out)
    throw new Error('Pass --months YYYY-MM,... and --out <file>')

  const monthly: Month[] = []
  for (const month of months) {
    const range = monthRange(month)
    const groups: number[] = []
    for (const group of base.groups) {
      let total = 0
      for (const repo of group.repos) {
        const count = await searchCount(`repo:${repo} is:issue created:${range.from}..${range.to}`)
        console.error(`${range.label} ${repo}: ${count}`)
        total += count
      }
      groups.push(total)
    }
    monthly.push({ ...range, groups })
  }
  const snapshot = { snapshotDate: new Date().toISOString().slice(0, 10), fetchedAt: new Date().toISOString(), groups: base.groups, monthly }
  writeNewJson(out, snapshot)
  console.log(JSON.stringify(headlines(snapshot), null, 2))
}

await main()
