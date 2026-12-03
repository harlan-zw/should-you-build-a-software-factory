import { execFile } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { promisify } from 'node:util'

const run = promisify(execFile)

/** Runs a public read through the agent-gh wrapper and parses its JSON output. */
export async function agentGh<T>(args: string[]): Promise<T> {
  const { stdout } = await run('agent-gh', args, { maxBuffer: 64 * 1024 * 1024 })
  return JSON.parse(stdout) as T
}

interface SearchCount { total_count: number, incomplete_results: boolean }

/** The search API allows 30 calls a minute. Callers wait this long between search calls. */
export const searchGapMs = 2_200

/** Waits after a secondary rate limit before the next try. GitHub asks for a few minutes. */
const rateLimitWaitMs = 90_000
const rateLimitTries = 6

function isRateLimited(error: unknown) {
  return error instanceof Error && /rate limit/i.test(error.message)
}

/** Returns the issue search total for a query. Waits and retries on a rate limit. Fails when GitHub marks the result incomplete. */
export async function searchCount(query: string): Promise<number> {
  const args = ['api', 'search/issues', '-f', `q=${query}`, '-F', 'per_page=1']
  let result: SearchCount | undefined
  for (let attempt = 1; !result; attempt++) {
    result = await agentGh<SearchCount>(args).catch(async (error: unknown) => {
      if (!isRateLimited(error) || attempt >= rateLimitTries)
        throw error
      console.error(`Rate limited, waiting ${rateLimitWaitMs / 1000}s (try ${attempt} of ${rateLimitTries})`)
      await sleep(rateLimitWaitMs)
      return undefined
    })
  }
  if (result.incomplete_results)
    throw new Error(`GitHub search returned incomplete results for: ${query}`)
  await sleep(searchGapMs)
  return result.total_count
}

/** Tries for one `gh` call. GitHub search sometimes answers 502 under heavy queries. */
const ghTries = 4

/** Runs the local `gh` and parses its JSON output. Retries server errors (5xx) after a short wait. */
export async function ghJson<T>(args: string[]): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    const result = await run('gh', args, { maxBuffer: 64 * 1024 * 1024 }).catch((error: unknown) => {
      if (attempt >= ghTries || !(error instanceof Error && /HTTP 5\d\d/.test(error.message)))
        throw error
      console.error(`gh server error, retrying (try ${attempt} of ${ghTries})`)
      return undefined
    })
    if (result)
      return JSON.parse(result.stdout) as T
    await sleep(5_000 * attempt)
  }
}

/** GraphQL aliases per request. Each alias is one search. */
const searchesPerRequest = 6

/**
 * Returns the search total for each query, in order, from GraphQL `issueCount`.
 * Uses the local `gh` login, because agent-gh refuses raw GraphQL. Read only, public repositories.
 * One request carries up to 6 searches as aliases, so it avoids the REST search rate limit.
 * Queries pass as variables, so they need no escaping.
 */
export async function graphqlSearchCounts(queries: string[]): Promise<number[]> {
  const counts: number[] = []
  for (let start = 0; start < queries.length; start += searchesPerRequest) {
    const batch = queries.slice(start, start + searchesPerRequest)
    const variables = batch.map((_, index) => `$q${index}: String!`).join(', ')
    const fields = batch.map((_, index) => `s${index}: search(query: $q${index}, type: ISSUE, first: 0) { issueCount }`).join('\n')
    const args = ['api', 'graphql', '-f', `query=query(${variables}) {\n${fields}\n}`]
    batch.forEach((query, index) => args.push('-f', `q${index}=${query}`))
    const result = await ghJson<{ data: Record<string, { issueCount: number }> }>(args)
    batch.forEach((_, index) => counts.push(result.data[`s${index}`]!.issueCount))
  }
  return counts
}

/** Writes a new data file. Fails when the file exists, so a re-run cannot overwrite data. */
export function writeNewJson(path: string, value: unknown) {
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`, { flag: 'wx' })
}

/** Reads `--name value` flags from argv. */
export function readFlags(argv: string[]): Map<string, string> {
  const flags = new Map<string, string>()
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!
    if (!arg.startsWith('--'))
      throw new Error(`Unexpected argument: ${arg}`)
    const value = argv[i + 1]
    if (value === undefined || value.startsWith('--'))
      throw new Error(`Flag ${arg} needs a value`)
    flags.set(arg.slice(2), value)
    i++
  }
  return flags
}
