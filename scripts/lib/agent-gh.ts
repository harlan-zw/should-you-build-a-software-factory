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

/** Returns the issue search total for a query. Fails when GitHub marks the result incomplete. */
export async function searchCount(query: string): Promise<number> {
  const result = await agentGh<SearchCount>(['api', 'search/issues', '-f', `q=${query}`, '-F', 'per_page=1'])
  if (result.incomplete_results)
    throw new Error(`GitHub search returned incomplete results for: ${query}`)
  await sleep(searchGapMs)
  return result.total_count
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
