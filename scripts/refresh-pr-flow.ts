/**
 * Monthly work in and work out for the repositories I maintain, from GitHub GraphQL search with the local `gh` login.
 * Work in: issues and PRs opened by other people. PRs created: every PR opened, by anyone but automation bots. My own and the factory's issues (routines file many) do not count. Work out: PRs merged, and how long resolved PRs stayed open.
 * Automation bots (Renovate, Dependabot, github-actions) are left out everywhere, so dependency churn does not count.
 *
 *   node --experimental-strip-types scripts/refresh-pr-flow.ts --base data/github/issue-intake-2026-11.json \
 *     --from 2025-01 --to 2026-11 --out data/github/pr-flow-2026-11.json
 */
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { ghJson, graphqlSearchCounts, readFlags, writeNewJson } from './lib/agent-gh.ts'

/** The Nuxt team owns the `nuxt/` repositories, so their PRs are not my queue. */
const teamOwners = ['nuxt/']
const me = ['harlan-zw', 'im-brundlefly']
const factory = 'harlan-github-agent'
const automationBots = ['renovate', 'dependabot', 'github-actions']
const notAutomation = automationBots.map(bot => `-author:app/${bot}`).join(' ')
const outside = `${[...me.map(login => `-author:${login}`), `-author:app/${factory}`].join(' ')} ${notAutomation}`

/** GitHub search rejects queries over 256 characters. */
const maxQueryLength = 256
/** GitHub search returns at most 1,000 results for one query. */
const searchCap = 1000

interface ClosedPr { createdAt: string, closedAt: string, merged: boolean, author: string }

export interface MonthFlow {
  month: string
  issuesOpened: number
  outsidePrsOpened: number
  /** Every PR opened this month, by me, the factory or other people. */
  prsOpened: number
  merged: { mine: number, factory: number, outside: number }
  closedUnmerged: number
  /** Hours from open to merge or close, for PRs resolved this month. */
  resolveHours: { all: Stats, outside: Stats }
}

interface Stats { count: number, mean: number | null, median: number | null }

/** Mean and median of a list of hours, rounded to one decimal. */
export function stats(hours: number[]): Stats {
  if (!hours.length)
    return { count: 0, mean: null, median: null }
  const sorted = [...hours].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  const median = sorted.length % 2 ? sorted[middle]! : (sorted[middle - 1]! + sorted[middle]!) / 2
  const round = (value: number) => Math.round(value * 10) / 10
  return { count: hours.length, mean: round(hours.reduce((sum, value) => sum + value, 0) / hours.length), median: round(median) }
}

/** Sorts a PR author into the groups the slide shows. Returns null for automation bots. */
export function authorGroup(login: string): 'mine' | 'factory' | 'outside' | null {
  if (me.includes(login))
    return 'mine'
  if (login === factory)
    return 'factory'
  if (automationBots.includes(login))
    return null
  return 'outside'
}

/** Splits repos into batches whose `repo:` qualifiers fit in one search with the filter. */
function chunkRepos(repos: string[], filter: string): string[][] {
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

function queries(repos: string[], filter: string) {
  return chunkRepos(repos, filter).map(batch => `${batch.map(repo => `repo:${repo}`).join(' ')} ${filter}`)
}

/** Returns every `YYYY-MM` from `from` to `to`, inclusive, with its UTC date range. */
function monthsBetween(from: string, to: string) {
  const months: { month: string, range: string }[] = []
  const [year, month] = from.split('-').map(Number) as [number, number]
  for (let date = new Date(Date.UTC(year, month - 1, 1)); date.toISOString().slice(0, 7) <= to; date = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1))) {
    const end = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0))
    months.push({ month: date.toISOString().slice(0, 7), range: `${date.toISOString().slice(0, 10)}..${end.toISOString().slice(0, 10)}` })
  }
  return months
}

/** Pages through one search and returns every closed PR. Fails when the search would pass the 1,000 result cap. */
async function closedPrs(query: string): Promise<ClosedPr[]> {
  const prs: ClosedPr[] = []
  let after: string | null = null
  do {
    const args = ['api', 'graphql', '-f', `query=query($q: String!, $after: String) {
  search(query: $q, type: ISSUE, first: 100, after: $after) {
    issueCount
    pageInfo { hasNextPage endCursor }
    nodes { ... on PullRequest { createdAt closedAt merged author { login } } }
  }
}`, '-f', `q=${query}`]
    if (after)
      args.push('-f', `after=${after}`)
    const search = (await ghJson<{ data: { search: { issueCount: number, pageInfo: { hasNextPage: boolean, endCursor: string }, nodes: (Omit<ClosedPr, 'author'> & { author: { login: string } | null })[] } } }>(args)).data.search
    if (search.issueCount >= searchCap)
      throw new Error(`Search passes the ${searchCap} result cap (${search.issueCount}): ${query}`)
    for (const node of search.nodes)
      prs.push({ ...node, author: node.author?.login ?? 'ghost' })
    after = search.pageInfo.hasNextPage ? search.pageInfo.endCursor : null
  } while (after)
  return prs
}

async function main() {
  const flags = readFlags(process.argv.slice(2))
  const base = JSON.parse(readFileSync(flags.get('base') ?? 'data/github/issue-intake-2026-11.json', 'utf8')) as { groups: { repos: string[] }[] }
  const from = flags.get('from')
  const to = flags.get('to')
  const out = flags.get('out')
  if (!from || !to || !out)
    throw new Error('Pass --from YYYY-MM --to YYYY-MM --out <file>')

  const repos = base.groups.flatMap(group => group.repos).filter(repo => !teamOwners.some(owner => repo.startsWith(owner)))
  const flow: MonthFlow[] = []
  for (const { month, range } of monthsBetween(from, to)) {
    const issueQueries = queries(repos, `is:issue ${outside} created:${range}`)
    const prQueries = queries(repos, `is:pr ${outside} created:${range}`)
    const allPrQueries = queries(repos, `is:pr ${notAutomation} created:${range}`)
    const counts = await graphqlSearchCounts([...issueQueries, ...prQueries, ...allPrQueries])
    const sum = (from: number, to: number) => counts.slice(from, to).reduce((total, count) => total + count, 0)
    const issuesOpened = sum(0, issueQueries.length)
    const outsidePrsOpened = sum(issueQueries.length, issueQueries.length + prQueries.length)
    const prsOpened = sum(issueQueries.length + prQueries.length, counts.length)

    const closed = (await Promise.all(queries(repos, `is:pr is:closed closed:${range} ${notAutomation}`).map(closedPrs))).flat()
    const merged = { mine: 0, factory: 0, outside: 0 }
    let closedUnmerged = 0
    const all: number[] = []
    const fromOutside: number[] = []
    for (const pr of closed) {
      const group = authorGroup(pr.author)
      if (!group)
        continue
      const hours = (Date.parse(pr.closedAt) - Date.parse(pr.createdAt)) / 3_600_000
      all.push(hours)
      if (group === 'outside')
        fromOutside.push(hours)
      if (pr.merged)
        merged[group]++
      else
        closedUnmerged++
    }
    const row = { month, issuesOpened, outsidePrsOpened, prsOpened, merged, closedUnmerged, resolveHours: { all: stats(all), outside: stats(fromOutside) } }
    console.error(JSON.stringify(row))
    flow.push(row)
  }
  writeNewJson(out, {
    snapshotDate: new Date().toISOString().slice(0, 10),
    fetchedAt: new Date().toISOString(),
    scope: 'Public repositories I maintain from the issue intake snapshot, without the Nuxt team\'s nuxt/ repositories. GitHub GraphQL search, local gh login, UTC months. Automation bots are excluded.',
    repos,
    months: flow,
  })
}

await main()
