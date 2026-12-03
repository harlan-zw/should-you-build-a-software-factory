/**
 * Harlan's own merged PRs per day, in public repositories, and open-to-merge times.
 * Compares the days Review was on with the days it was off (26 to 28 November 2026).
 *
 * Fetch and write:
 *   node --experimental-strip-types scripts/refresh-harlan-prs.ts --from 2026-11-17 --to 2026-11-30 \
 *     --cache ~/scratch/harlan-prs-2026-11 --out data/github/harlan-prs-2026-11.json
 * Recompute from an existing cache without network calls: add `--offline true`.
 *
 * Reads go through agent-gh only. The cache holds prs.jsonl (one search row per PR).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { setTimeout as sleep } from 'node:timers/promises'
import { agentGh, readFlags, searchCount, searchGapMs, writeNewJson } from './lib/agent-gh.ts'

const author = 'harlan-zw'

/** The windows the Review-off slide compares. Inclusive UTC dates. */
const windows = [
  { id: 'reviewOn', label: 'Review on', from: '2026-11-17', to: '2026-11-25' },
  { id: 'reviewOff', label: 'Review off', from: '2026-11-26', to: '2026-11-28' },
] as const

interface SearchRow { repository: { nameWithOwner: string }, number: number, createdAt: string, closedAt: string }

const key = (row: SearchRow) => `${row.repository.nameWithOwner}#${row.number}`
const minutesOpen = (row: SearchRow) => (Date.parse(row.closedAt) - Date.parse(row.createdAt)) / 60_000
const mergeDay = (row: SearchRow) => row.closedAt.slice(0, 10)

/** Nearest-rank quantile, rounded index. The same method as scripts/refresh-speed.ts. */
function quantile(values: number[], p: number): number {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.min(sorted.length - 1, Math.floor(p * (sorted.length - 1) + 0.5))]!
}

/** Every UTC date from `from` to `to`, inclusive. */
function dates(from: string, to: string): string[] {
  const list: string[] = []
  for (let at = Date.parse(`${from}T00:00:00Z`); at <= Date.parse(`${to}T00:00:00Z`); at += 86_400_000)
    list.push(new Date(at).toISOString().slice(0, 10))
  return list
}

function summary(rows: SearchRow[]) {
  const minutes = rows.map(minutesOpen)
  return {
    merged: rows.length,
    p50Minutes: rows.length ? Math.round(quantile(minutes, 0.5)) : null,
    p90Minutes: rows.length ? Math.round(quantile(minutes, 0.9)) : null,
  }
}

/** Pure core: search rows in, per-day and per-window summaries out. */
export function summarise(rows: SearchRow[], from: string, to: string) {
  const byDay = Map.groupBy(rows, mergeDay)
  const days = dates(from, to).map(date => ({ date, ...summary(byDay.get(date) ?? []) }))
  const windowSummaries = windows.map((window) => {
    const span = dates(window.from, window.to)
    const inWindow = rows.filter(row => span.includes(mergeDay(row)))
    const result = summary(inWindow)
    return { ...window, days: span.length, ...result, perDay: Math.round(result.merged / span.length * 10) / 10 }
  })
  return { days, windows: windowSummaries }
}

async function fetchDay(date: string): Promise<SearchRow[]> {
  const expected = await searchCount(`author:${author} is:pr is:merged is:public merged:${date}`)
  if (expected >= 1000)
    throw new Error(`${date} has ${expected} PRs; search caps at 1000.`)
  const found = await agentGh<SearchRow[]>(['search', 'prs', '--author', author, '--merged', '--merged-at', date, '--visibility', 'public', '--limit', '1000', '--json', 'repository,number,createdAt,closedAt'])
  await sleep(searchGapMs)
  if (found.length !== expected)
    throw new Error(`${date}: search total ${expected}, fetched ${found.length}`)
  console.error(`${date}: ${found.length} merged PRs`)
  return found
}

const readJsonl = <T>(path: string): T[] => existsSync(path)
  ? readFileSync(path, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line) as T)
  : []

async function main() {
  const flags = readFlags(process.argv.slice(2))
  const from = flags.get('from') ?? '2026-11-17'
  const to = flags.get('to') ?? '2026-11-30'
  const cache = flags.get('cache')
  if (!cache)
    throw new Error('Pass --cache <dir> for prs.jsonl')
  mkdirSync(cache, { recursive: true })
  const prsPath = join(cache, 'prs.jsonl')
  const offline = flags.get('offline') === 'true'

  let rows: SearchRow[]
  if (offline) {
    rows = readJsonl<SearchRow>(prsPath)
  }
  else {
    const unique = new Map<string, SearchRow>()
    for (const date of dates(from, to)) {
      for (const row of await fetchDay(date))
        unique.set(key(row), row)
    }
    rows = [...unique.values()]
    writeFileSync(prsPath, rows.map(row => `${JSON.stringify(row)}\n`).join(''))
  }

  const output = {
    window: { from, to },
    scope: `Merged PRs authored by ${author} in public repositories, from GitHub search. Bucketed by UTC merge date. Open to merge, wall clock.`,
    ...(offline ? {} : { fetchedAt: new Date().toISOString() }),
    context: 'Review was off from 26 to 28 November 2026. The factory opened and merged no PRs on those days (data/factory/agent-2026-11-30.json). Escaped bugs are not measured.',
    ...summarise(rows, from, to),
  }
  const out = flags.get('out')
  if (out)
    writeNewJson(out, output)
  else
    console.log(JSON.stringify(output, null, 2))
}

await main()
