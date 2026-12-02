/**
 * Daily issues and PRs across everything I maintain, everyone included: me, the factory and other people,
 * public and private repositories. GitHub GraphQL search counts with the local `gh` login; counts only.
 * Automation bots (Renovate, Dependabot, github-actions) are left out.
 *
 *   node --experimental-strip-types scripts/count-attention.ts --out data/github/attention-2026-12-02.json
 */
import process from 'node:process'
import { graphqlSearchCounts, readFlags, writeNewJson } from './lib/agent-gh.ts'

/** My account holds public and private repositories; skilld-dev is mine; the rest are modules I maintain. */
const scopes = ['user:harlan-zw', 'org:skilld-dev', 'repo:nuxt-modules/og-image repo:nuxt-modules/robots repo:nuxt-modules/sitemap repo:unjs/unhead']
const automationBots = '-author:app/renovate -author:app/dependabot -author:app/github-actions'
const authors = { everyone: automationBots, me: 'author:harlan-zw', alt: 'author:im-brundlefly', factory: 'author:app/harlan-github-agent' }
const periods = [
  { key: '2025', range: '2025-01-01..2025-12-31', days: 365 },
  { key: 'factory', range: '2026-09-01..2026-11-30', days: 91 },
] as const
const kinds = ['issue', 'pr'] as const
const visibilities = ['public', 'private'] as const

type Author = keyof typeof authors

interface Search { kind: typeof kinds[number], visibility: typeof visibilities[number], author: Author, period: typeof periods[number]['key'], query: string }

/** Every search the snapshot needs. Each one counts a single scope, so the totals add up across scopes. */
export function searches(): Search[] {
  return kinds.flatMap(kind => visibilities.flatMap(visibility => (Object.keys(authors) as Author[]).flatMap(author => periods.flatMap(period => scopes.map(scope => ({
    kind,
    visibility,
    author,
    period: period.key,
    query: `${scope} is:${kind} is:${visibility} ${authors[author]} created:${period.range}`,
  }))))))
}

async function main() {
  const out = readFlags(process.argv.slice(2)).get('out')
  if (!out)
    throw new Error('Pass --out <file>')
  const all = searches()
  const counts = await graphqlSearchCounts(all.map(search => search.query))
  const sum = (filter: (search: Search) => boolean) => all.reduce((total, search, index) => total + (filter(search) ? counts[index]! : 0), 0)
  const result = periods.map(period => ({
    period: period.key,
    range: period.range,
    days: period.days,
    ...Object.fromEntries(kinds.map((kind) => {
      const of = (author: Author, visibility?: string) => sum(search => search.kind === kind && search.period === period.key && search.author === author && (!visibility || search.visibility === visibility))
      const everyone = of('everyone')
      const mine = of('me') + of('alt')
      const factory = of('factory')
      return [kind, {
        total: everyone,
        perDay: Math.round(everyone / period.days * 10) / 10,
        private: of('everyone', 'private'),
        byAuthor: { mine, factory, others: everyone - mine - factory },
      }]
    })),
  }))
  writeNewJson(out, {
    snapshotDate: new Date().toISOString().slice(0, 10),
    scope: 'Issues and PRs created in my repositories (public and private), skilld-dev, nuxt-modules og-image, robots and sitemap, and unjs/unhead. Everyone counts but automation bots. Until September 2026 the factory opened PRs as harlan-zw, so "mine" includes factory work.',
    periods: result,
  })
  console.log(JSON.stringify(result, null, 2))
}

if (import.meta.url === `file://${process.argv[1]}`)
  await main()
