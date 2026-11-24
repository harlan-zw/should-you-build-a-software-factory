# Sydney evidence

The chart inputs live in `data/`. The title terrain uses monthly commit totals from the original deck. The speaker notes name sources for each example.

## E13. CI minutes and the shared install

- The August 2026 five-repository sample has 16,929 hosted job minutes and 31,313 self-hosted job minutes. It undercounts August.
- The Hogwild ledger covers 2 June to 20 November 2026. It shows 110,700 job minutes and US$777.11 at its configured GitHub-hosted Linux rate.
- The dashboard rounds each job up for comparison. Its estimate excludes allowances and runner operating costs.
- Nuxt SEO PR #359 gives its main PR checks a shared dependency install at commit `ba0b1d9bb58`. PR #563 shortens the PR gate. [Shared install](https://github.com/harlan-zw/nuxtseo.com/pull/359) · [Shorter gate](https://github.com/harlan-zw/nuxtseo.com/pull/563)

## E14. Runner memory

- The earlier CI host had 60 GiB of RAM. Container limits added up to 164 GiB.
- The recorded Nuxt SEO deploy peak was 10.7 GiB.
- Nuxt SEO PR #753 limits heavy matrix builds to one at a time. [Workflow change](https://github.com/harlan-zw/nuxtseo.com/pull/753)

## Factory snapshot, 24 November 2026

- `data/factory/agent-2026-11-24.json` holds aggregates only. It covers 15 August to 23 November 2026, UTC.
- Openings and merges come from the Journal. An opening is a published issue work or baseline repair PR. A merge reads the PR's current revision.
- The same query reproduces the earlier snapshot at its 19 November cutoff: 584 openings, 546 matched PRs, and 509 merges.
- Daily fixes, conflicts, and findings come from Stats. Per-step run counts come from the Stats work table.
- Payback counts agent turns from 17 November, when turn tracking started. Prices are API list rates checked on 17 November.
- The Review comment on slide 11 is Unhead PR #1104, captured on 24 November after the Status line change. [Unhead #1104](https://github.com/unjs/unhead/pull/1104)
