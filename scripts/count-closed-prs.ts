/**
 * Pull requests closed without merging against those merged, each month since the factory started.
 * Same repositories as count-merges.ts: mine (public and private), skilld-dev, the nuxt-modules
 * I maintain, unjs/unhead and nuxt/scripts. GitHub GraphQL search counts with the local `gh` login;
 * counts only, no titles or authors.
 * Two groups: the factory's own account, and everyone but automation bots. Until September 2026 the
 * factory opened PRs as harlan-zw, so "everyone" holds much of its early work.
 *
 *   node --experimental-strip-types scripts/count-closed-prs.ts --out data/github/closed-prs-2026-12-02.json
 */
import process from 'node:process'
import { graphqlSearchCounts, readFlags, writeNewJson } from './lib/agent-gh.ts'

const scopes = [
  'user:harlan-zw',
  'org:skilld-dev',
  'repo:nuxt-modules/og-image repo:nuxt-modules/robots repo:nuxt-modules/sitemap repo:unjs/unhead repo:nuxt/scripts',
]
const groups = {
  factory: 'author:app/harlan-github-agent',
  everyone: '-author:app/renovate -author:app/dependabot -author:app/github-actions',
} as const
const states = {
  merged: 'is:merged',
  closedUnmerged: 'is:closed is:unmerged',
} as const

/** From the factory's first commit to the end of November 2026. */
const months = [
  { month: '2026-08', range: '2026-08-15..2026-08-31' },
  { month: '2026-09', range: '2026-09-01..2026-09-30' },
  { month: '2026-10', range: '2026-10-01..2026-10-31' },
  { month: '2026-11', range: '2026-11-01..2026-11-30' },
]

type Group = keyof typeof groups
type State = keyof typeof states

async function main() {
  const out = readFlags(process.argv.slice(2)).get('out')
  if (!out)
    throw new Error('Pass --out <file>')
  const plan = months.flatMap(month => (Object.keys(groups) as Group[]).flatMap(group => (Object.keys(states) as State[]).map(state => ({ month: month.month, group, state, queries: scopes.map(scope => `${scope} is:pr ${states[state]} ${groups[group]} closed:${month.range}`) }))))
  const counts = await graphqlSearchCounts(plan.flatMap(item => item.queries))
  let offset = 0
  const totals = plan.map((item) => {
    const value = counts.slice(offset, offset + item.queries.length).reduce((total, count) => total + count, 0)
    offset += item.queries.length
    return { month: item.month, group: item.group, state: item.state, value }
  })
  const pick = (month: string, group: Group, state: State) => totals.find(total => total.month === month && total.group === group && total.state === state)!.value
  const perMonth = months.map(month => ({
    month: month.month,
    range: month.range,
    factory: { merged: pick(month.month, 'factory', 'merged'), closedUnmerged: pick(month.month, 'factory', 'closedUnmerged') },
    everyone: { merged: pick(month.month, 'everyone', 'merged'), closedUnmerged: pick(month.month, 'everyone', 'closedUnmerged') },
  }))
  writeNewJson(out, {
    snapshotDate: new Date().toISOString().slice(0, 10),
    scope: 'Pull requests closed in my repositories (public and private), skilld-dev, nuxt-modules og-image, robots and sitemap, unjs/unhead and nuxt/scripts, from 15 August to 30 November 2026, by the month they closed. "factory" is the harlan-github-agent app; "everyone" is everyone but automation bots, including the factory.',
    months: perMonth,
  })
  console.log(JSON.stringify(perMonth, null, 2))
}

if (import.meta.url === `file://${process.argv[1]}`)
  await main()
