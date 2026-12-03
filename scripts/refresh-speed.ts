/**
 * Open-to-merge times for factory-authored PRs in public repositories.
 *
 * Fetch and write:
 *   node --experimental-strip-types scripts/refresh-speed.ts --from 2026-08-15 --to 2026-11-30 \
 *     --cache ~/scratch/factory-speed-2026-11-30 --out data/factory/speed-2026-11-30.json
 * Recompute from an existing cache without network calls: add `--offline true`.
 *
 * The cache holds prs.jsonl (search rows) and detail.jsonl (one `pr view` row per PR).
 * A re-run reuses detail rows that exist, so an interrupted fetch can resume.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { agentGh, readFlags, searchCount, searchGapMs, writeNewJson } from './lib/agent-gh.ts'

const factoryLogin = 'app/harlan-github-agent'
const maintainerLogin = 'harlan-zw'

interface SearchRow { repository: { nameWithOwner: string }, number: number, createdAt: string, closedAt: string }
interface DetailRow { repo: string, number: number, commits: number, mergedBy: string, head: string }
interface Group { label: string, count: number, p50Minutes: number, p90Minutes: number }

const key = (repo: string, number: number) => `${repo}#${number}`

/** Nearest-rank quantile, rounded index. Matches the method behind speed-2026-11-23.json. */
function quantile(values: number[], p: number): number {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.min(sorted.length - 1, Math.floor(p * (sorted.length - 1) + 0.5))]!
}

/** Pure core: joins search rows with detail rows and returns the speed summary. */
export function summarise(prs: SearchRow[], details: DetailRow[]) {
  const detailByKey = new Map(details.map(d => [key(d.repo, d.number), d]))
  const all = prs.map((pr) => {
    const detail = detailByKey.get(key(pr.repository.nameWithOwner, pr.number))
    if (!detail)
      throw new Error(`Missing detail row for ${key(pr.repository.nameWithOwner, pr.number)}`)
    const minutes = (Date.parse(pr.closedAt) - Date.parse(pr.createdAt)) / 60_000
    return { ...detail, minutes }
  })
  const rows = all.filter(r => !r.head.startsWith('release/'))
  const group = (label: string, set: typeof rows): Group => {
    const minutes = set.map(r => r.minutes)
    return { label, count: set.length, p50Minutes: Math.round(quantile(minutes, 0.5)), p90Minutes: Math.round(quantile(minutes, 0.9)) }
  }
  const human = rows.filter(r => r.mergedBy === maintainerLogin)
  const others = rows.filter(r => r.mergedBy !== factoryLogin && r.mergedBy !== maintainerLogin)
  const byLogin: Record<string, number> = {}
  for (const r of others)
    byLogin[r.mergedBy] = (byLogin[r.mergedBy] ?? 0) + 1
  return {
    searched: all.length,
    releaseExcluded: all.length - rows.length,
    groups: {
      all: group('All factory PRs (no releases)', rows),
      oneCommit: group('One commit: no Repair round', rows.filter(r => r.commits === 1)),
      repaired: group('2+ commits: Repair or rework', rows.filter(r => r.commits > 1)),
      autoMerged: group('Merged by the factory', rows.filter(r => r.mergedBy === factoryLogin)),
      humanMerged: group('Merged by me', human),
      humanOne: group('Merged by me, one commit', human.filter(r => r.commits === 1)),
      humanRepaired: group('Merged by me, 2+ commits', human.filter(r => r.commits > 1)),
    },
    mergedByOthers: { count: others.length, byLogin },
  }
}

/** Splits an inclusive UTC date range into chunks of at most `days` days. */
function dateChunks(from: string, to: string, days: number): [string, string][] {
  const day = 86_400_000
  const end = Date.parse(`${to}T00:00:00Z`)
  const chunks: [string, string][] = []
  for (let start = Date.parse(`${from}T00:00:00Z`); start <= end; start += days * day) {
    const last = Math.min(start + (days - 1) * day, end)
    chunks.push([new Date(start).toISOString().slice(0, 10), new Date(last).toISOString().slice(0, 10)])
  }
  return chunks
}

const readJsonl = <T>(path: string): T[] => existsSync(path)
  ? readFileSync(path, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line) as T)
  : []

async function fetchSearchRows(from: string, to: string): Promise<SearchRow[]> {
  const rows = new Map<string, SearchRow>()
  for (const [start, end] of dateChunks(from, to, 30)) {
    const range = `${start}..${end}`
    const expected = await searchCount(`author:${factoryLogin} is:pr is:merged merged:${range}`)
    if (expected >= 1000)
      throw new Error(`${range} has ${expected} PRs; search caps at 1000. Use smaller chunks.`)
    const found = await agentGh<SearchRow[]>(['search', 'prs', '--author', factoryLogin, '--merged', '--merged-at', range, '--limit', '1000', '--json', 'repository,number,createdAt,closedAt'])
    await new Promise(resolve => setTimeout(resolve, searchGapMs))
    if (found.length !== expected)
      throw new Error(`${range}: search total ${expected}, fetched ${found.length}`)
    for (const row of found)
      rows.set(key(row.repository.nameWithOwner, row.number), row)
    console.error(`${range}: ${found.length} merged PRs`)
  }
  return [...rows.values()]
}

interface PrView { commits: unknown[], mergedBy: { login: string } | null, headRefName: string }

async function fetchDetails(prs: SearchRow[], path: string): Promise<DetailRow[]> {
  const have = new Set(readJsonl<DetailRow>(path).map(d => key(d.repo, d.number)))
  const todo = prs.filter(pr => !have.has(key(pr.repository.nameWithOwner, pr.number)))
  console.error(`Fetching ${todo.length} PR details (${have.size} cached)`)
  const worker = async () => {
    for (let pr = todo.shift(); pr; pr = todo.shift()) {
      const repo = pr.repository.nameWithOwner
      const view = await agentGh<PrView>(['pr', 'view', String(pr.number), '-R', repo, '--json', 'commits,mergedBy,headRefName'])
      if (!view.mergedBy)
        throw new Error(`${key(repo, pr.number)} has no merger`)
      const row: DetailRow = { repo, number: pr.number, commits: view.commits.length, mergedBy: view.mergedBy.login, head: view.headRefName }
      appendFileSync(path, `${JSON.stringify(row)}\n`)
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker))
  return readJsonl<DetailRow>(path)
}

async function main() {
  const flags = readFlags(process.argv.slice(2))
  const from = flags.get('from') ?? '2026-08-15'
  const to = flags.get('to') ?? '2026-11-30'
  const cache = flags.get('cache')
  if (!cache)
    throw new Error('Pass --cache <dir> for prs.jsonl and detail.jsonl')
  mkdirSync(cache, { recursive: true })
  const prsPath = join(cache, 'prs.jsonl')
  const detailPath = join(cache, 'detail.jsonl')
  const offline = flags.get('offline') === 'true'

  let prs: SearchRow[]
  if (offline) {
    prs = readJsonl<SearchRow>(prsPath)
  }
  else {
    prs = await fetchSearchRows(from, to)
    writeFileSync(prsPath, prs.map(row => `${JSON.stringify(row)}\n`).join(''))
  }
  const details = offline ? readJsonl<DetailRow>(detailPath) : await fetchDetails(prs, detailPath)
  const summary = summarise(prs, details)
  const output = {
    window: { from, to },
    scope: 'Public repositories only. Factory-authored merged PRs from GitHub search, release PRs excluded. Open to merge, wall clock.',
    ...(offline ? {} : { fetchedAt: new Date().toISOString() }),
    searched: summary.searched,
    releaseExcluded: summary.releaseExcluded,
    groups: summary.groups,
    mergedByOthers: { ...summary.mergedByOthers, note: 'Counted after the release exclusion. Merged by neither the factory nor me.' },
  }
  const out = flags.get('out')
  if (out)
    writeNewJson(out, output)
  else
    console.log(JSON.stringify(output, null, 2))
}

await main()
