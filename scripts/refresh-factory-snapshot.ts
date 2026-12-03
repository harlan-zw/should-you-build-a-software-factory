// Read-only refresh of `data/factory/agent-*.json`.
//
// Sources:
// - Harlan GitHub Agent dashboard API: `/api/stats` and `/api/stats/payback` (GET only).
// - The Journal: the service SQLite on Hogwild, opened with `readOnly: true` over `ssh hogwild`.
//
// Run:
//   node --experimental-strip-types scripts/refresh-factory-snapshot.ts \
//     --from 2026-08-15 --to 2026-12-01 --payback-from 2026-11-17 --payback-to 2026-12-01 \
//     --out data/factory/agent-2026-12-01.json [--compare data/factory/agent-2026-11-24.json] \
//     [--raw-dir ~/scratch/factory-refresh/run]
//
// Every `to` date is exclusive, in UTC. `--raw-dir` keeps the raw API responses and the
// per-PR Journal rows for drift checks. Keep it outside the repository.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import process from 'node:process'
import { parseArgs } from 'node:util'

const DAY_MS = 86_400_000
const SCORED_FROM = '2026-09-29'
const BLOCKING_ABOVE = 80
const ILLUSTRATIVE_MONTHLY_PLAN_USD = 250
const JOURNAL_PATH = '~/.local/share/harlan-github-agent/state.sqlite'
const HARLAN = 'harlan-zw'
const AGENT = 'harlan-github-agent[bot]'

// Fixed display rows. The order is the slide order.
const NAMED_ROUTINES = [
  { source: 'daily-checkin', label: 'Daily check-ins', detail: 'Site health checks' },
  { source: 'ci-review', label: 'CI review', detail: 'Failing and flaky checks' },
  { source: 'sentry-checkin', label: 'Sentry', detail: 'Production errors' },
  { source: 'dependency-updates', label: 'Dependency updates', detail: 'Weekly upgrades' },
] as const
const OTHER_ROUTINE_NAMES: Record<string, string> = {
  'd1-query-review': 'D1',
  'seo-review': 'SEO',
  'perf-review': 'perf',
  'agent-retro': 'retros',
  'vitals-review': 'vitals',
  'agent-feedback': 'feedback',
  'trial-report': 'trial reports',
  'ready-digest': 'digests',
}
const ROLES = [
  { role: 'issue_work', label: 'Bug fix PR', unit: 'merged PR' },
  { role: 'review_fix', label: 'PR fix after Review', unit: 'useful fix' },
  { role: 'conflict_resolution', label: 'Conflict resolution', unit: 'useful fix' },
  { role: 'adversarial_review', label: 'Review', unit: 'caught bug' },
] as const

// ---------- Arguments ----------

interface Options {
  from: string
  to: string
  paybackFrom: string
  paybackTo: string
  out: string
  compare: string | undefined
  rawDir: string | undefined
}

function parseDate(name: string, value: string | undefined): string {
  assert.ok(value !== undefined, `--${name} is required (YYYY-MM-DD)`)
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/, `--${name} must be YYYY-MM-DD`)
  return value
}

function parseOptions(argv: string[]): Options {
  const { values } = parseArgs({
    args: argv,
    options: {
      'from': { type: 'string' },
      'to': { type: 'string' },
      'payback-from': { type: 'string' },
      'payback-to': { type: 'string' },
      'out': { type: 'string' },
      'compare': { type: 'string' },
      'raw-dir': { type: 'string' },
    },
  })
  assert.ok(values.out !== undefined, '--out is required')
  return {
    from: parseDate('from', values.from),
    to: parseDate('to', values.to),
    paybackFrom: parseDate('payback-from', values['payback-from']),
    paybackTo: parseDate('payback-to', values['payback-to']),
    out: values.out,
    compare: values.compare,
    rawDir: values['raw-dir'],
  }
}

const iso = (date: string) => `${date}T00:00:00.000Z`
const round2 = (n: number) => Math.round(n * 100) / 100

// ---------- Dashboard API ----------

interface Api { baseUrl: string, authorization: string }

function readApi(configDir: string): Api {
  const baseUrl = readFileSync(join(configDir, 'control-url'), 'utf8').trim()
  const password = readFileSync(join(configDir, 'dashboard-password'), 'utf8').trim()
  return { baseUrl, authorization: `Basic ${Buffer.from(`agent:${password}`).toString('base64')}` }
}

async function getJson(api: Api, path: string): Promise<unknown> {
  const response = await fetch(new URL(path, api.baseUrl), {
    method: 'GET',
    headers: { authorization: api.authorization, accept: 'application/json' },
    signal: AbortSignal.timeout(120_000),
  })
  assert.equal(response.status, 200, `GET ${path} returned ${response.status}`)
  return response.json()
}

interface StatsDay { date: string, openedPullRequests: number, fixCommits: number, conflictResolutions: number, reviewFindings: number }
interface StatsWork { _tag: string, work?: string, [key: string]: unknown }
interface Stats {
  generatedAt: string
  range: { from: string, to: string, timeZone: string }
  coverage: { pullRequestTriage: { _tag: string, startedAt?: string } }
  summary: Record<'changedPullRequests' | 'conflictResolutions' | 'fixCommits' | 'openedPullRequests' | 'reviewFindings', { value: number }>
  days: StatsDay[]
  work: StatsWork[]
}
interface PaybackKind {
  work: { _tag: 'Role', role: string } | { _tag: 'Routine', name: string }
  agentTurns: number
  turnsWithoutUsage: number
  tokens: { input: number, cachedInput: number, output: number }
  cost: { _tag: string, usd?: number }
  outcomes: { useful: number }
  costPerUseful: number | null
  wastedShare: number | null
  breakEvenMinutes: number | null
}
interface Payback { ratesCheckedOn: string, hourlyValue: number, kinds: PaybackKind[] }

// ---------- Journal (read-only, over ssh) ----------

interface OpeningRow {
  publishedAt: string
  repo: string
  pr: number | null
  kind: 'issue_work' | 'baseline_repair'
  issueAuthor: string | null
  prSubjectId: number | null
  mergedAt: string | null
  prState: string | null
  prRevisionObservedAt: string | null
  firstReviewFixAt: string | null
  firstConflictFixAt: string | null
  routines: Array<{ name: string, createdAt: string, updatedAt: string }>
}
interface Journal {
  readAt: string
  openings: OpeningRow[]
  firstTurnAt: string | null
  findings: {
    byScore: Array<[number, number]>
    distinct: number
    blocking: number
    pullRequestsReviewed: number
    pullRequestsWithFindings: number
    pullRequestsBlocked: number
    followUpsChosenForRepair: number
  }
  gateProjectionsUpdated: Array<{ outcome: string, n: number }>
}

// Runs on Hogwild under Node 22. It opens the Journal read-only and only runs SELECTs.
const JOURNAL_QUERY = String.raw`
import { DatabaseSync } from 'node:sqlite'
import { homedir } from 'node:os'
const p = JSON.parse(process.env.FACTORY_PARAMS)
const db = new DatabaseSync(p.path.replace(/^~/, homedir()), { readOnly: true })
db.exec('PRAGMA query_only = ON')
db.exec('BEGIN')
const all = (sql, ...args) => db.prepare(sql).all(...args)
const readAt = new Date().toISOString()

const openings = all(` + '`' + String.raw`
  WITH openings AS (
    SELECT pc.published_at, pc.pull_request_number AS pr, t.kind, s.id AS issue_subject, s.repository_id AS repo_id, rep.github AS repo
    FROM publication_commands pc
    JOIN tasks t ON t.id = pc.task_id
    JOIN subjects s ON s.id = t.subject_id
    JOIN repositories rep ON rep.id = s.repository_id
    WHERE pc.state_tag = 'Published' AND t.kind IN ('issue_work', 'baseline_repair')
      AND pc.published_at >= ? AND pc.published_at < ?
  )
  SELECT o.published_at AS publishedAt, o.repo, o.pr, o.kind,
    CASE WHEN o.kind = 'issue_work' THEN json_extract(ir.payload, '$.author') END AS issueAuthor,
    ps.id AS prSubjectId,
    json_extract(pr.payload, '$.mergedAt') AS mergedAt,
    json_extract(pr.payload, '$.state') AS prState,
    pr.observed_at AS prRevisionObservedAt,
    (SELECT MIN(fpc.published_at) FROM publication_commands fpc JOIN tasks ft ON ft.id = fpc.task_id
      WHERE ft.subject_id = ps.id AND ft.kind = 'review_fix' AND fpc.state_tag = 'Published') AS firstReviewFixAt,
    (SELECT MIN(fpc.published_at) FROM publication_commands fpc JOIN tasks ft ON ft.id = fpc.task_id
      WHERE ft.subject_id = ps.id AND ft.kind = 'resolve_conflict' AND fpc.state_tag = 'Published') AS firstConflictFixAt,
    (SELECT json_group_array(json_object('name', ro.name, 'createdAt', c.created_at, 'updatedAt', c.updated_at))
      FROM candidates c JOIN routines ro ON ro.id = c.routine_id
      WHERE c.result_tag = 'Merged' AND ro.repository = o.repo AND c.pull_request = o.pr
        AND c.created_at >= ? AND c.created_at < ?) AS routines
  FROM openings o
  LEFT JOIN subjects s ON s.id = o.issue_subject
  LEFT JOIN revisions ir ON ir.id = s.current_revision_id
  LEFT JOIN subjects ps ON ps.repository_id = o.repo_id AND ps.github_number = o.pr AND ps.kind = 'pull_request'
  LEFT JOIN revisions pr ON pr.id = ps.current_revision_id
  ORDER BY o.published_at
` + '`' + String.raw`, p.from, p.to, p.from, p.to).map(row => ({ ...row, routines: JSON.parse(row.routines) }))

const firstTurnAt = all('SELECT MIN(completed_at) AS at FROM agent_turns WHERE completed_at >= ? AND completed_at < ?', p.paybackFrom, p.paybackTo)[0].at

const findingCtes = ` + '`' + String.raw`
  WITH raw AS (
    SELECT rr.subject_id, rr.completed_at,
      json_extract(f.value, '$._tag') AS tag,
      json_extract(f.value, '$.impact') AS impact,
      COALESCE(json_extract(f.value, '$.details.fingerprint'), json_extract(f.value, '$.summary')) AS fp
    FROM review_runs rr, json_each(rr.findings) f
    WHERE rr.completed_at >= ? AND rr.completed_at < ?
  ),
  latest AS (
    SELECT subject_id, fp, impact, ROW_NUMBER() OVER (PARTITION BY subject_id, fp ORDER BY completed_at DESC) AS rn
    FROM raw WHERE tag IN ('Open', 'Logged') AND impact IS NOT NULL
  ),
  per_pr AS (SELECT subject_id, MAX(impact) AS top FROM latest WHERE rn = 1 GROUP BY subject_id)
` + '`' + String.raw`
const byScore = all(findingCtes + 'SELECT CAST(impact AS INTEGER) AS score, COUNT(*) AS n FROM latest WHERE rn = 1 GROUP BY 1 ORDER BY 1', p.scoredFrom, p.to)
const summary = all(findingCtes + ` + '`' + String.raw`
  SELECT
    (SELECT COUNT(*) FROM latest WHERE rn = 1) AS distinctFindings,
    (SELECT COUNT(*) FROM latest WHERE rn = 1 AND impact > ?) AS blocking,
    (SELECT COUNT(*) FROM per_pr) AS withFindings,
    (SELECT COUNT(*) FROM per_pr WHERE top > ?) AS blocked,
    (SELECT COUNT(DISTINCT subject_id) FROM review_runs WHERE completed_at >= ? AND completed_at < ?) AS reviewed,
    (SELECT COUNT(*) FROM logged_finding_requests WHERE requested_at >= ? AND requested_at < ?) AS followUps
` + '`' + String.raw`, p.scoredFrom, p.to, p.blockingAbove, p.blockingAbove, p.scoredFrom, p.to, p.scoredFrom, p.to)[0]

const gateProjectionsUpdated = p.projectionsUpdatedAfter === null ? [] : all(` + '`' + String.raw`
  SELECT g.outcome_tag AS outcome, COUNT(*) AS n
  FROM review_gate_projections g JOIN review_runs rr ON rr.id = g.review_run_id
  WHERE rr.completed_at >= ? AND rr.completed_at < ? AND g.updated_at >= ?
  GROUP BY 1
` + '`' + String.raw`, p.from, p.to, p.projectionsUpdatedAfter)

db.exec('COMMIT')
db.close()
process.stdout.write(JSON.stringify({
  readAt, openings, firstTurnAt, gateProjectionsUpdated,
  findings: {
    byScore: byScore.map(r => [r.score, r.n]),
    distinct: summary.distinctFindings,
    blocking: summary.blocking,
    pullRequestsReviewed: summary.reviewed,
    pullRequestsWithFindings: summary.withFindings,
    pullRequestsBlocked: summary.blocked,
    followUpsChosenForRepair: summary.followUps,
  },
}))
`

function readJournal(params: Record<string, unknown>): Journal {
  // The params travel in an environment variable. The query file arrives on stdin.
  const env = `FACTORY_PARAMS=${shellQuote(JSON.stringify(params))}`
  const result = spawnSync('ssh', ['-o', 'BatchMode=yes', 'hogwild', `${env} node --no-warnings --input-type=module -`], {
    input: JOURNAL_QUERY,
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
    timeout: 600_000,
  })
  assert.equal(result.status, 0, `Journal query failed: ${result.stderr}`)
  return JSON.parse(result.stdout) as Journal
}

const shellQuote = (value: string) => `'${value.replaceAll('\'', `'\\''`)}'`

// ---------- Pure assembly ----------

function work(stats: Stats, tag: string, kind?: string): StatsWork {
  const found = stats.work.find(w => w._tag === tag && (kind === undefined || w.work === kind))
  assert.ok(found !== undefined, `Stats has no work row ${tag} ${kind ?? ''}`)
  return found
}
const pick = (w: StatsWork, keys: string[]) => Object.fromEntries(keys.map(key => [key, w[key]]))

function roleKind(payback: Payback, role: string): PaybackKind {
  const found = payback.kinds.find(k => k.work._tag === 'Role' && k.work.role === role)
  assert.ok(found !== undefined, `Payback has no role ${role}`)
  return found
}

type Source = 'routine' | 'github-issue' | 'baseline-repair'
interface MergedPullRequest { repo: string, pr: number, mergedAt: string, source: Source, routine: string | undefined, issueAuthor: string | null, row: OpeningRow }

// One entry per merged PR. A routine Candidate that names the PR wins; the earliest one if several do.
function mergedPullRequests(openings: OpeningRow[], to: string): MergedPullRequest[] {
  const byKey = new Map<string, MergedPullRequest>()
  for (const row of openings) {
    if (row.pr === null || row.mergedAt === null || row.mergedAt >= to)
      continue
    const key = `${row.repo}#${row.pr}`
    if (byKey.has(key))
      continue
    const routine = [...row.routines].sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0]?.name
    const source: Source = routine !== undefined ? 'routine' : row.kind === 'baseline_repair' ? 'baseline-repair' : 'github-issue'
    byKey.set(key, { repo: row.repo, pr: row.pr, mergedAt: row.mergedAt, source, routine, issueAuthor: row.issueAuthor, row })
  }
  return [...byKey.values()]
}

function mergedBySource(merged: MergedPullRequest[]) {
  const routineCount = (name: string) => merged.filter(m => m.routine === name).length
  const named = new Set<string>(NAMED_ROUTINES.map(r => r.source))
  const others = merged.filter(m => m.source === 'routine' && !named.has(m.routine!))
  const otherNames = [...new Set(others.map(m => m.routine!))]
  const knownOrder = Object.keys(OTHER_ROUTINE_NAMES)
  otherNames.sort((a, b) => (knownOrder.indexOf(a) + 1 || 99) - (knownOrder.indexOf(b) + 1 || 99))
  const issues = merged.filter(m => m.source === 'github-issue')
  const mine = issues.filter(m => m.issueAuthor === HARLAN).length
  const agent = issues.filter(m => m.issueAuthor === AGENT).length
  return [
    ...NAMED_ROUTINES.map(r => ({ ...r, routine: true, merged: routineCount(r.source) })),
    { source: 'other-routines', label: 'Other checks', detail: otherNames.map(n => OTHER_ROUTINE_NAMES[n] ?? n).join(', '), routine: true, merged: others.length },
    { source: 'github-issues', label: 'GitHub issues', detail: `${mine} mine, ${issues.length - mine - agent} others, ${agent} agent`, routine: false, merged: issues.length },
    { source: 'baseline-repair', label: 'Broken main branch', detail: 'Repaired before other work', routine: false, merged: merged.filter(m => m.source === 'baseline-repair').length },
  ]
}

// `readOn` is the Sydney date of the read: the long form for `source`, the ISO form for `outcomesReadOn`.
function buildSnapshot(options: Options, stats: Stats, payback: Payback, journal: Journal, readOn: { long: string, iso: string }) {
  const to = iso(options.to)
  const openings = journal.openings
  const merged = mergedPullRequests(openings, to)
  /** CI issues fixed: merges from the CI review Routine plus broken main branches repaired, by merge day. */
  const ciFixedOn = new Map<string, number>()
  for (const m of merged.filter(m => m.routine === 'ci-review' || m.source === 'baseline-repair'))
    ciFixedOn.set(m.mergedAt.slice(0, 10), (ciFixedOn.get(m.mergedAt.slice(0, 10)) ?? 0) + 1)
  const mergedCount = openings.filter(o => o.pr !== null && o.mergedAt !== null && o.mergedAt < to).length
  const fixedBefore = (at: string | null) => at !== null && at < to
  const routineKinds = payback.kinds.filter(k => k.work._tag === 'Routine')
  const sum = (pickValue: (k: PaybackKind) => number) => payback.kinds.reduce((total, k) => total + pickValue(k), 0)

  const opened = new Map<string, number>()
  const mergedOn = new Map<string, number>()
  for (const o of openings)
    opened.set(o.publishedAt.slice(0, 10), (opened.get(o.publishedAt.slice(0, 10)) ?? 0) + 1)
  for (const o of openings) {
    if (o.pr !== null && o.mergedAt !== null && o.mergedAt < to)
      mergedOn.set(o.mergedAt.slice(0, 10), (mergedOn.get(o.mergedAt.slice(0, 10)) ?? 0) + 1)
  }
  const statDates = new Set(stats.days.map(d => d.date))
  for (const date of [...opened.keys(), ...mergedOn.keys()])
    assert.ok(statDates.has(date), `Journal date ${date} is outside the Stats days`)

  const findings = journal.findings
  const snapshot = {
    source: `Harlan GitHub Agent Stats, Payback, and Journal, read on ${readOn.long}`,
    readAt: journal.readAt,
    from: stats.range.from,
    to: stats.range.to,
    paybackFrom: iso(options.paybackFrom),
    paybackTo: iso(options.paybackTo),
    timeZone: stats.range.timeZone,
    pullRequests: {
      openings: openings.length,
      openingsWithPullRequest: openings.filter(o => o.pr !== null).length,
      merged: mergedCount,
      mergedWithReviewFix: merged.filter(m => fixedBefore(m.row.firstReviewFixAt)).length,
      mergedWithConflictResolution: merged.filter(m => fixedBefore(m.row.firstConflictFixAt)).length,
    },
    mergedBySource: mergedBySource(merged),
    stats: {
      changedPullRequests: stats.summary.changedPullRequests.value,
      fixCommits: stats.summary.fixCommits.value,
      conflictResolutions: stats.summary.conflictResolutions.value,
      reviewRuns: work(stats, 'Review').runs as number,
      reviewFindings: stats.summary.reviewFindings.value,
    },
    findingScores: {
      scoredFrom: SCORED_FROM,
      distinct: findings.distinct,
      pullRequestsReviewed: findings.pullRequestsReviewed,
      pullRequestsWithFindings: findings.pullRequestsWithFindings,
      pullRequestsBlocked: findings.pullRequestsBlocked,
      followUpsChosenForRepair: findings.followUpsChosenForRepair,
      blocking: findings.blocking,
      blockingAbove: BLOCKING_ABOVE,
      byScore: findings.byScore,
    },
    payback: {
      firstTurnAt: journal.firstTurnAt,
      ratesCheckedOn: payback.ratesCheckedOn,
      outcomesReadOn: readOn.iso,
      illustrativeMonthlyPlanUsd: ILLUSTRATIVE_MONTHLY_PLAN_USD,
      windowDays: (Date.parse(iso(options.paybackTo)) - Date.parse(iso(options.paybackFrom))) / DAY_MS,
      hourlyValueUsd: payback.hourlyValue,
      agentTurns: sum(k => k.agentTurns),
      inputTokens: sum(k => k.tokens.input),
      cachedInputTokens: sum(k => k.tokens.cachedInput),
      outputTokens: sum(k => k.tokens.output),
      estimatedUsd: round2(sum(k => k.cost.usd ?? 0)),
      repair: { agentTurns: roleKind(payback, 'review_fix').agentTurns, wastedPercent: Math.round((roleKind(payback, 'review_fix').wastedShare ?? 0) * 100) },
      conflictResolution: { agentTurns: roleKind(payback, 'conflict_resolution').agentTurns, wastedPercent: Math.round((roleKind(payback, 'conflict_resolution').wastedShare ?? 0) * 100) },
      review: { agentTurns: roleKind(payback, 'adversarial_review').agentTurns, estimatedUsd: round2(roleKind(payback, 'adversarial_review').cost.usd ?? 0) },
      routinesEstimatedUsd: round2(routineKinds.reduce((total, k) => total + (k.cost.usd ?? 0), 0)),
      roles: ROLES.map(({ role, label, unit }) => {
        const k = roleKind(payback, role)
        return {
          role,
          label,
          unit,
          agentTurns: k.agentTurns,
          useful: k.costPerUseful === null ? null : k.outcomes.useful,
          estimatedUsd: round2(k.cost.usd ?? 0),
          costPerUsefulUsd: k.costPerUseful === null ? null : round2(k.costPerUseful),
          breakEvenMinutes: k.breakEvenMinutes === null ? null : round2(k.breakEvenMinutes),
        }
      }),
      turnsWithUsage: sum(k => k.agentTurns) - sum(k => k.turnsWithoutUsage),
    },
    work: {
      pullRequestTriage: { ...pick(work(stats, 'PullRequestTriage'), ['runs']), coverageFrom: stats.coverage.pullRequestTriage.startedAt },
      issueTriage: pick(work(stats, 'Task', 'issue_triage'), ['runs', 'completed']),
      issueWork: pick(work(stats, 'Task', 'issue_work'), ['runs', 'completed', 'publishedCommits']),
      review: pick(work(stats, 'Review'), ['runs', 'ready', 'blocked', 'findings']),
      repair: pick(work(stats, 'Task', 'review_fix'), ['runs', 'publishedCommits']),
      conflictResolution: pick(work(stats, 'Task', 'conflict_resolution'), ['runs', 'publishedCommits']),
      routine: pick(work(stats, 'Routine'), ['runs', 'completed', 'candidates']),
    },
    days: stats.days.map(day => ({
      date: day.date,
      opened: opened.get(day.date) ?? 0,
      merged: mergedOn.get(day.date) ?? 0,
      fixCommits: day.fixCommits,
      conflictResolutions: day.conflictResolutions,
      reviewFindings: day.reviewFindings,
      ciFixed: ciFixedOn.get(day.date) ?? 0,
    })),
  }

  // Invariants. A failure means a definition drifted, so stop instead of writing a file.
  assert.equal(snapshot.pullRequests.openings, stats.summary.openedPullRequests.value, 'Journal openings differ from Stats openedPullRequests')
  for (const day of stats.days)
    assert.equal(opened.get(day.date) ?? 0, day.openedPullRequests, `Journal openings differ from Stats on ${day.date}`)
  assert.equal(merged.length, mergedCount, 'A merged PR has more than one opening')
  assert.equal(snapshot.mergedBySource.reduce((total, s) => total + s.merged, 0), mergedCount, 'mergedBySource does not sum to merged')
  assert.equal(findings.byScore.reduce((total, [, n]) => total + n, 0), findings.distinct, 'byScore does not sum to distinct')
  assert.equal(findings.byScore.filter(([score]) => score > BLOCKING_ABOVE).reduce((total, [, n]) => total + n, 0), findings.blocking, 'byScore above the bar differs from blocking')
  assert.equal(snapshot.days.reduce((total, d) => total + d.merged, 0), mergedCount, 'days.merged does not sum to merged')
  return { snapshot, merged }
}

// ---------- Output ----------

// Matches the hand formatting of agent-2026-11-24.json: flat objects inside arrays and
// arrays of number pairs sit on one line.
function format(value: unknown, indent = ''): string {
  const inner = `${indent}  `
  const isFlatObject = (v: unknown) => v !== null && typeof v === 'object' && !Array.isArray(v) && Object.values(v).every(x => x === null || typeof x !== 'object')
  const isPair = (v: unknown) => Array.isArray(v) && v.every(x => typeof x === 'number')
  const inline = (v: unknown): string => Array.isArray(v)
    ? `[${v.map(inline).join(', ')}]`
    : v !== null && typeof v === 'object'
      ? `{ ${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${inline(x)}`).join(', ')} }`
      : JSON.stringify(v)
  if (Array.isArray(value)) {
    if (value.length > 0 && value.every(isPair))
      return inline(value)
    return `[\n${value.map(v => inner + (isFlatObject(v) ? inline(v) : format(v, inner))).join(',\n')}\n${indent}]`
  }
  if (value !== null && typeof value === 'object')
    return `{\n${Object.entries(value).map(([k, v]) => `${inner}${JSON.stringify(k)}: ${format(v, inner)}`).join(',\n')}\n${indent}}`
  return JSON.stringify(value)
}

function diff(oldValue: unknown, newValue: unknown, path = ''): string[] {
  if (Array.isArray(oldValue) && Array.isArray(newValue) && path.endsWith('days')) {
    const byDate = new Map((newValue as Array<{ date: string }>).map(d => [d.date, d]))
    return (oldValue as Array<{ date: string }>).flatMap(d => diff(d, byDate.get(d.date), `${path}[${d.date}]`))
  }
  if (oldValue !== null && newValue !== null && typeof oldValue === 'object' && typeof newValue === 'object') {
    const keys = new Set([...Object.keys(oldValue), ...Object.keys(newValue)])
    return [...keys].flatMap(k => diff((oldValue as Record<string, unknown>)[k], (newValue as Record<string, unknown>)[k], path ? `${path}.${k}` : k))
  }
  return JSON.stringify(oldValue) === JSON.stringify(newValue) ? [] : [`${path}: ${JSON.stringify(oldValue)} -> ${JSON.stringify(newValue)}`]
}

function headline(s: ReturnType<typeof buildSnapshot>['snapshot']) {
  const routine = s.mergedBySource.filter(x => x.routine).reduce((t, x) => t + x.merged, 0)
  const role = (name: string) => s.payback.roles.find(r => r.role === name)!.estimatedUsd
  const pct = (n: number, d: number) => Math.round(n / d * 1000) / 10
  return {
    merged: s.pullRequests.merged,
    openings: s.pullRequests.openings,
    mergedBySource: Object.fromEntries(s.mergedBySource.map(x => [x.source, x.merged])),
    routineMerged: routine,
    routineSharePercent: pct(routine, s.pullRequests.merged),
    paybackUsd: s.payback.estimatedUsd,
    gateSharePercent: pct(s.payback.review.estimatedUsd + role('review_fix'), s.payback.estimatedUsd),
    routinesAndIssueSharePercent: pct(s.payback.routinesEstimatedUsd + role('issue_work'), s.payback.estimatedUsd),
    findingsDistinct: s.findingScores.distinct,
    findingsBlocking: s.findingScores.blocking,
    findingsNonBlockingPercent: pct(s.findingScores.distinct - s.findingScores.blocking, s.findingScores.distinct),
    pullRequestsReviewed: s.findingScores.pullRequestsReviewed,
    routineRuns: s.work.routine.runs,
    routineCandidates: s.work.routine.candidates,
  }
}

async function main() {
  const options = parseOptions(process.argv.slice(2))
  const api = readApi(join(homedir(), '.config/harlan-github-agent'))
  const query = (from: string, to: string) => `from=${from}&to=${to}&time_zone=UTC`
  const compareWith = options.compare === undefined ? undefined : JSON.parse(readFileSync(options.compare, 'utf8')) as { readAt?: string }
  const [stats, payback] = await Promise.all([
    getJson(api, `/api/stats?${query(options.from, options.to)}`) as Promise<Stats>,
    getJson(api, `/api/stats/payback?${query(options.paybackFrom, options.paybackTo)}`) as Promise<Payback>,
  ])
  const journal = readJournal({
    path: JOURNAL_PATH,
    from: iso(options.from),
    to: iso(options.to),
    paybackFrom: iso(options.paybackFrom),
    paybackTo: iso(options.paybackTo),
    scoredFrom: iso(SCORED_FROM),
    blockingAbove: BLOCKING_ABOVE,
    // Gate projections that changed after the compared snapshot was read move Review ready and blocked counts.
    projectionsUpdatedAfter: compareWith === undefined ? null : (compareWith.readAt ?? iso(options.to)),
  })
  const readAt = new Date(journal.readAt)
  const readOn = {
    long: new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Sydney' }).format(readAt),
    iso: new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney' }).format(readAt),
  }
  const { snapshot, merged } = buildSnapshot(options, stats, payback, journal, readOn)

  writeFileSync(options.out, `${format(snapshot)}\n`)
  console.log(`Wrote ${options.out}`)
  console.log(JSON.stringify(headline(snapshot), null, 2))

  if (options.rawDir !== undefined) {
    mkdirSync(options.rawDir, { recursive: true })
    writeFileSync(join(options.rawDir, 'stats.json'), JSON.stringify(stats, null, 2))
    writeFileSync(join(options.rawDir, 'payback.json'), JSON.stringify(payback, null, 2))
    writeFileSync(join(options.rawDir, 'journal-openings.json'), JSON.stringify(journal.openings, null, 2))
    writeFileSync(join(options.rawDir, 'merged.json'), JSON.stringify(merged.map(({ row, ...rest }) => ({ ...rest, prRevisionObservedAt: row.prRevisionObservedAt, routines: row.routines })), null, 2))
  }

  if (compareWith !== undefined) {
    const differences = diff(compareWith, snapshot)
    console.log(`\nDifferences against ${options.compare}: ${differences.length}`)
    for (const line of differences)
      console.log(`  ${line}`)
    console.log(`Gate projections updated since the compared read: ${JSON.stringify(journal.gateProjectionsUpdated)}`)
  }
}

await main()
