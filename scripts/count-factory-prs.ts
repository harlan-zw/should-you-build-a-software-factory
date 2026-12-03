/**
 * Counts the pull requests merged into the factory itself: every squash merge that touched
 * `packages/harlan-github-agent` in a local harlan-agent-kit checkout, per week from the cutoff,
 * split into fixes and everything else by the Conventional Commits type.
 *
 *   node --experimental-strip-types scripts/count-factory-prs.ts ~/pkg/harlan-agent-kit 2026-12-01
 *
 * Reads git history only. Prints aggregates: no subjects or authors.
 */
import { execFileSync } from 'node:child_process'
import process from 'node:process'

const cutoff = '2026-08-15'
const weekMs = 7 * 86_400_000

interface Merge { day: string, fix: boolean }

/** Squash merges end in "(#123)". Their type is the first word of the subject. */
export function parseMerges(log: string): Merge[] {
  return log.split('\n').filter(Boolean).flatMap((line) => {
    const [day = '', subject = ''] = line.split('\t')
    if (!/\(#\d+\)$/.test(subject))
      return []
    return [{ day, fix: /^fix\b/.test(subject) }]
  })
}

/** Merges per week from the cutoff, up to the day before `to`. */
export function weekly(merges: Merge[], to: string) {
  const start = Date.parse(`${cutoff}T00:00:00Z`)
  const end = Date.parse(`${to}T00:00:00Z`)
  const weeks = Array.from({ length: Math.ceil((end - start) / weekMs) }, (_, index) => ({ from: new Date(start + index * weekMs).toISOString().slice(0, 10), merged: 0, fixes: 0 }))
  for (const merge of merges) {
    const at = Date.parse(`${merge.day}T00:00:00Z`)
    if (at < start || at >= end)
      continue
    const week = weeks[Math.floor((at - start) / weekMs)]!
    week.merged++
    if (merge.fix)
      week.fixes++
  }
  return weeks
}

function main() {
  const [repo, to] = process.argv.slice(2)
  if (!repo || !to)
    throw new Error('Pass the harlan-agent-kit checkout and the exclusive end day (YYYY-MM-DD)')
  const log = execFileSync('git', ['-C', repo, 'log', '--format=%ad%x09%s', '--date=short', 'origin/main', '--', 'packages/harlan-github-agent'], { encoding: 'utf8' })
  const head = execFileSync('git', ['-C', repo, 'rev-parse', 'origin/main'], { encoding: 'utf8' }).trim()
  const weeks = weekly(parseMerges(log), to)
  const merged = weeks.reduce((sum, week) => sum + week.merged, 0)
  const fixes = weeks.reduce((sum, week) => sum + week.fixes, 0)
  console.log(JSON.stringify({ generated: to, repository: 'harlan-zw/harlan-agent-kit', path: 'packages/harlan-github-agent', revision: head, from: cutoff, to, merged, fixes, weeks }, null, 2))
}

if (import.meta.url === `file://${process.argv[1]}`)
  main()
