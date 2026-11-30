# Sydney evidence

The chart inputs live in `data/`. The title terrain uses monthly commit totals from the original deck. The speaker notes name sources for each example.

## E13. CI minutes and the shared install

- The August 2026 five-repository sample has 16,929 hosted job minutes and 31,313 self-hosted job minutes. It undercounts August.
- The Hogwild ledger covers 2 June to 20 November 2026. It shows 110,700 job minutes and US$777.11 at its configured GitHub-hosted Linux rate.
- The dashboard rounds each job up for comparison. Its estimate excludes allowances and runner operating costs.
- From the speaker's records; not in `data/`: the GitHub Actions bill Harlan remembers was about US$100. The dashboard prices each rounded job at US$0.006 per minute. At the 20 November snapshot, 3 jobs were running and 10 were queued.
- Nuxt SEO PR #359 gives its main PR checks a shared dependency install at commit `ba0b1d9bb58`. PR #563 shortens the PR gate. [Shared install](https://github.com/harlan-zw/nuxtseo.com/pull/359) · [Shorter gate](https://github.com/harlan-zw/nuxtseo.com/pull/563)

## E14. Runner memory

- The earlier CI host had 60 GiB of RAM. Container limits added up to 164 GiB.
- The recorded Nuxt SEO deploy peak was 10.7 GiB.
- Nuxt SEO PR #753 limits heavy matrix builds to one at a time. [Workflow change](https://github.com/harlan-zw/nuxtseo.com/pull/753)

## E15. Factory inputs

- GitHub issues and PRs are one input. The other inputs are scheduled Routines.
- The Routine names come from `mergedBySource` in `data/factory/agent-2026-11-24.json`: `daily-checkin` (site health), `sentry-checkin` (production errors), `ci-review` (failing and flaky checks) and `dependency-updates` (weekly upgrades).
- Each Routine has a Skill of the same name in Harlan Agent Kit. The `dependency-updates` Skill updates dependencies weekly. [Skills](https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills)
- `data/trees/today/.github/routines.yml` shows one schedule: `daily-checkin` at 08:40 Sydney time, in propose mode.

## E16. Agent tools

- The Harlan GitHub Agent README lists two agent providers: Codex and OpenCode. OpenCode reaches GLM through the Z.ai coding plan.
- Claude Code is not a factory provider. Harlan uses it directly, in native terminals that the same dashboard opens. [Harlan GitHub Agent](https://github.com/harlan-zw/harlan-agent-kit/tree/main/packages/harlan-github-agent)

## E17. Test examples

- Both tests on the test slide come from `data/trees/talk-evidence/eslint/no-test-file-reads.md`, a saved copy of the rule docs. The file-read assertion is line 13. The behaviour example is lines 20 and 21.
- The quote comes from the `unit-tests` Skill in Harlan Agent Kit. [unit-tests Skill](https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills/unit-tests) · [Rule docs](https://github.com/harlan-zw/eslint-plugin-harlanzw/blob/main/src/rules/no-test-file-reads.md)

## E21. Time from PR open to merge

- `data/factory/speed-2026-11-23.json` holds open-to-merge times for factory-authored PRs merged from 15 August to 23 November 2026.
- Source: GitHub search for merged PRs by `app/harlan-github-agent`, read on 1 December 2026, plus each PR's commit count and merger. Public repositories only: 370 PRs, 350 after release PRs are excluded. The Journal counts 531 merges, so private repositories are missing.
- The factory merged 44 PRs itself: median 7 minutes, p90 2.3 hours. These carry the auto-merge label, which only low-judgement changes get, so they are smaller on average.
- I merged 303: median 11.7 hours, p90 11 days.
- The trade slide's two "I merge it" Speed rows use only PRs I merged. One commit: 218 PRs, median 7.9 hours (`humanOne`). Two or more commits, from Repair or conflict rework: 85 PRs, median 25 hours (`humanRepaired`).
- Across every merger, factory merges included: one-commit PRs, median 5.6 hours; PRs with two or more commits, median 21.1 hours. Extra commits are a proxy for Repair rounds and conflict rework. Larger changes need more rounds, so this does not isolate the cost of Review.
- Times are wall clock, including nights and weekends.

## E22. Factory snapshot, 24 November 2026

- `data/factory/agent-2026-11-24.json` holds aggregates only. It covers 15 August to 23 November 2026, UTC.
- Openings and merges come from the Journal. An opening is a published issue work or baseline repair PR. A merge reads the PR's current revision.
- The same query reproduces the earlier snapshot at its 19 November cutoff: 584 openings, 546 matched PRs, and 509 merges.
- Daily fixes, conflicts, and findings come from Stats. Per-step run counts come from the Stats work table.
- Payback counts agent turns from 17 November, when turn tracking started. Prices are API list rates checked on 17 November.
- `payback.roles` and `payback.routinesEstimatedUsd` break down the same 17 to 24 November UTC Payback window (8 calendar days, 2,448 turns, US$1,044.69 API list equivalent across 1,940 turns with usage), using settled pull request outcomes read on 28 November. Pre-merge Review (`US$793.19`) and Repair (`US$127.73`) take 88% of list-price spend. Routines (`US$52.27`) and issue work (`US$16.87`) take 7%. These are API list prices; Harlan pays flat plans. Review returns `MeasureFirst` because the Journal records no priced outcome for caught bugs.
- The Review comment on the "What I see before I merge" slide is Unhead PR #1104, captured on 24 November after the Status line change. [Unhead #1104](https://github.com/unjs/unhead/pull/1104)
- `mergedBySource` splits the 531 merges by where the work started. A merge counts for a routine when a routine Candidate names its pull request. The 105 GitHub issues had 52 issues filed by Harlan, 46 by other people, and 7 by the agent. The 59 base-branch repairs fixed a broken main branch before other work.
- Routine runs count runs scheduled from 15 August to 23 November: 1,604 runs, 1,402 completed, 540 candidate issues. Sentry ran as its own routine before the daily check-in took it over.
- Claude Code `/ship` and scheduled task behaviour on the "Start with what your tools already ship" slide comes from the Claude Code docs, read on 24 November. [/ship and /steward](https://code.claude.com/docs/en/ship-command) · [Scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks)
- `findingScores` counts Review findings from runs completed 29 September to 23 November. Impact scoring started on 29 September. Each finding counts once per PR, by fingerprint or summary, at its latest score. Findings above 80 block a merge under the Review contract. Review checked 3,148 PRs, not only factory PRs: 1,891 had a finding, and 327 had one above 80. Harlan chose 31 follow-ups for Repair.
- Two different findings counts appear on the slides. `findingScores.distinct` (10,249) counts every scored finding, blocking or follow-up, once per PR from 29 September; 646 of them block. `stats.reviewFindings` (2,759) comes from Stats: it sums the blocking (`Open`) findings of each completed Review run from 15 August, so a finding that survives a re-Review counts again, and follow-ups are left out. Runs before 29 September carry no impact score. For scale, Stats records 2,257 blocked Review runs. The Stats definition is in the Harlan GitHub Agent source (`src/stats.ts`, `src/store.ts`). The `findingScores` definition comes from this section; its query is not in the repository.
- The factory merges PRs with the auto-merge label, which only low-judgement changes get: 44 public PRs (E21). A person merges everything else.

## E23. A worker that changed Git HEAD

- From the speaker's records; not in `data/`.
- The Service Incident on 22 October 2026 records a worker on Unlighthouse #456 that returned with Git HEAD different from its starting commit. The controller checked it before staging the patch and published no PR. The slide cites `createIssueWorktreeManager`, which is in the Harlan GitHub Agent source (`src/worktree.ts`). [Unlighthouse #456](https://github.com/harlan-zw/unlighthouse/issues/456)

## E24. Failed runs on one issue

- From the speaker's records; not in `data/`.
- Nuxt SEO Utils #138 took 19 attempts: 11 gave unusable issue work output, 7 gave unusable PR text, and the nineteenth opened a PR. The slide also cites Harlan Agent Kit #145, #151 and #183.
