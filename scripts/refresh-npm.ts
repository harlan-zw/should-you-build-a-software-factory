/**
 * npm downloads for the packages in an existing snapshot, over a new 30-day window.
 * Keeps the package list and repository mapping of the base file, so old and new compare.
 *
 *   node --experimental-strip-types scripts/refresh-npm.ts --base data/npm/sydney-downloads.json \
 *     --to 2026-11-29 --out data/npm/downloads-2026-11-30.json
 * If npm has not published the last day yet, add --fill-last-day true: a 0 on the last day
 * takes the previous day's count, and the file records which packages were filled.
 * Print headlines for an existing file: --summary <file>
 */
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { setTimeout as sleep } from 'node:timers/promises'
import { readFlags, writeNewJson } from './lib/agent-gh.ts'

interface Project { name: string, repo: string, logo: string, packages: string[] }
interface Snapshot { from: string, to: string, maintainer: string, projects: Project[], repositories: Record<string, Record<string, number>> }
interface RangeResponse { downloads: { day: string, downloads: number }[], package: string }

const day = 86_400_000
const isoDate = (ms: number) => new Date(ms).toISOString().slice(0, 10)

/** Headline sums with the same rules as slide 020-open-source.vue. */
export function headlines(snapshot: Snapshot) {
  const byPackage = new Map(Object.values(snapshot.repositories).flatMap(packages => Object.entries(packages)))
  const featured = new Set(snapshot.projects.flatMap(project => project.packages))
  const featuredRepos = new Set(snapshot.projects.map(project => project.repo))
  const other = Object.entries(snapshot.repositories)
    .filter(([repo, packages]) => !featuredRepos.has(repo) && !Object.keys(packages).some(pkg => featured.has(pkg)))
    .flatMap(([, packages]) => Object.entries(packages).filter(([pkg]) => !pkg.startsWith('@unhead/')).map(([, count]) => count))
  const sum = (counts: number[]) => counts.reduce((total, count) => total + count, 0)
  const rows: Record<string, { downloads: number, packages: number }> = {}
  for (const project of snapshot.projects) {
    const counts = project.packages.map((pkg) => {
      const count = byPackage.get(pkg)
      if (count === undefined)
        throw new Error(`${pkg} is featured but has no download count`)
      return count
    })
    rows[project.name] = { downloads: sum(counts), packages: counts.length }
  }
  rows['Other packages'] = { downloads: sum(other), packages: other.length }
  return rows
}

async function fetchRange(pkg: string, from: string, to: string): Promise<RangeResponse> {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(`https://api.npmjs.org/downloads/range/${from}:${to}/${pkg}`, { signal: AbortSignal.timeout(30_000) })
    if (response.ok)
      return await response.json() as RangeResponse
    if ((response.status === 429 || response.status >= 500) && attempt < 8) {
      const retryAfter = Number(response.headers.get('retry-after'))
      await sleep(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1_000 : 5_000 * attempt)
      continue
    }
    throw new Error(`${pkg}: npm returned ${response.status}`)
  }
}

async function main() {
  const flags = readFlags(process.argv.slice(2))
  const summaryFile = flags.get('summary')
  if (summaryFile) {
    console.log(JSON.stringify(headlines(JSON.parse(readFileSync(summaryFile, 'utf8')) as Snapshot), null, 2))
    return
  }
  const base = JSON.parse(readFileSync(flags.get('base') ?? 'data/npm/sydney-downloads.json', 'utf8')) as Snapshot
  const to = flags.get('to')
  const out = flags.get('out')
  if (!to || !out)
    throw new Error('Pass --to YYYY-MM-DD and --out <file>')
  const days = Number(flags.get('days') ?? 30)
  const fillLastDay = flags.get('fill-last-day') === 'true'
  const filled: string[] = []
  const from = isoDate(Date.parse(`${to}T00:00:00Z`) - (days - 1) * day)

  const jobs = Object.entries(base.repositories).flatMap(([repo, packages]) => Object.keys(packages).map(pkg => ({ repo, pkg })))
  const counts = new Map<string, number>()
  const queue = [...jobs]
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const result = await fetchRange(job.pkg, from, to)
      if (result.downloads.length !== days)
        throw new Error(`${job.pkg}: expected ${days} days, got ${result.downloads.length}`)
      if (result.downloads[0]!.day !== from || result.downloads.at(-1)!.day !== to)
        throw new Error(`${job.pkg}: range ${result.downloads[0]!.day}..${result.downloads.at(-1)!.day}`)
      const entries = result.downloads.map(entry => entry.downloads)
      // npm publishes a day late. When asked, an unpublished last day repeats the day before.
      if (fillLastDay && entries.at(-1) === 0 && (entries.at(-2) ?? 0) > 0) {
        entries[entries.length - 1] = entries.at(-2)!
        filled.push(job.pkg)
      }
      counts.set(job.pkg, entries.reduce((total, count) => total + count, 0))
      if (job.pkg === 'nuxt' && entries.at(-1) === 0)
        throw new Error(`nuxt has 0 downloads on ${to}; npm data may lag (try --fill-last-day true)`)
      await sleep(400)
    }
  }
  await Promise.all(Array.from({ length: 2 }, worker))

  const repositories: Snapshot['repositories'] = {}
  for (const { repo, pkg } of jobs) {
    repositories[repo] ??= {}
    repositories[repo][pkg] = counts.get(pkg)!
  }
  const estimated = filled.length
    ? { day: to, rule: 'npm had not published this day; each listed package repeats its previous day', packages: filled }
    : undefined
  const snapshot = { from, to, maintainer: base.maintainer, fetchedAt: new Date().toISOString(), ...(estimated ? { estimated } : {}), projects: base.projects, repositories }
  writeNewJson(out, snapshot)
  console.log(JSON.stringify({ from, to, packages: jobs.length, headlines: headlines(snapshot) }, null, 2))
}

await main()
