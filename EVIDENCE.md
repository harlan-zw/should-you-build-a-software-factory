# Sydney evidence

The chart inputs live in `data/`. The title terrain uses monthly commit totals from the original deck. The speaker notes name sources for each example.

## E13. CI minutes

- The August 2026 five-repository sample has 16,929 hosted job minutes and 31,313 self-hosted job minutes. It undercounts August.
- The Hogwild ledger covers 2 June to 20 November 2026. It shows 110,700 job minutes and US$777.11 at its configured GitHub-hosted Linux rate.
- On 2 December 2026 the Hogwild dashboard showed 131,124.1 job minutes and estimated savings of US$948.92 at the same rate. Slides use these figures.
- The dashboard rounds each job up for comparison. Its estimate excludes allowances and runner operating costs.
- From the speaker's records; not in `data/`: the GitHub Actions bill Harlan remembers was about US$100. The dashboard prices each rounded job at US$0.006 per minute. At the 20 November snapshot, 3 jobs were running and 10 were queued.
- Notes only, cut from the slide on 1 December 2026: Nuxt SEO PR #359 gives its main PR checks a shared dependency install at commit `ba0b1d9bb58`. PR #563 shortens the PR gate. [Shared install](https://github.com/harlan-zw/nuxtseo.com/pull/359) · [Shorter gate](https://github.com/harlan-zw/nuxtseo.com/pull/563)

## E14. Runner memory

- Not in the main run since 1 December 2026. The spare slide "The runner ran out of memory" keeps the memory chart.

- The earlier CI host had 60 GiB of RAM. Container limits added up to 164 GiB.
- The recorded Nuxt SEO deploy peak was 10.7 GiB.
- Nuxt SEO PR #753 limits heavy matrix builds to one at a time. [Workflow change](https://github.com/harlan-zw/nuxtseo.com/pull/753)

## E15. Factory inputs

- GitHub issues and PRs are one input. The other inputs are scheduled Routines.
- The Routine names come from `mergedBySource` in `data/factory/agent-2026-11-30.json`: `daily-checkin` (site health), `sentry-checkin` (production errors), `ci-review` (failing and flaky checks) and `dependency-updates` (weekly upgrades).
- Each Routine has a Skill of the same name in Harlan Agent Kit. The `dependency-updates` Skill updates dependencies weekly. [Skills](https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills)
- `data/trees/today/.github/routines.yml` shows one schedule: `daily-checkin` at 08:40 Sydney time, in propose mode.

## E16. Agent tools

- The Harlan GitHub Agent README lists two agent providers: Codex and OpenCode. OpenCode reaches GLM through the Z.ai coding plan.
- Claude Code is not a factory provider. Harlan uses it directly, in native terminals that the same dashboard opens. [Harlan GitHub Agent](https://github.com/harlan-zw/harlan-agent-kit/tree/main/packages/harlan-github-agent)

## E17. Test examples

- Both tests on the test slide come from `data/trees/talk-evidence/eslint/no-test-file-reads.md`, a saved copy of the rule docs. The file-read assertion is line 13. The behaviour example is lines 20 and 21.
- The quote comes from the `unit-tests` Skill in Harlan Agent Kit. [unit-tests Skill](https://github.com/harlan-zw/harlan-agent-kit/tree/main/harlan-agent-kit/skills/unit-tests) · [Rule docs](https://github.com/harlan-zw/eslint-plugin-harlanzw/blob/main/src/rules/no-test-file-reads.md)

## E21. Time from PR open to merge

- `data/factory/speed-2026-11-29.json` holds open-to-merge times for factory-authored PRs merged from 15 August to 29 November 2026.
- Source: GitHub search for merged PRs by `app/harlan-github-agent`, plus each PR's commit count and merger. `scripts/refresh-speed.ts` produced the file from a search cache cut at the end of 29 November. Public repositories only: 381 PRs, 361 after 20 release PRs are excluded. The Journal counts 547 merges in the same window (E22), so private repositories are missing.
- The factory merged 44 PRs itself: median 7 minutes, p90 2.3 hours. These carry the auto-merge label, which only low-judgement changes get, so they are smaller on average.
- I merged 314: median 11.1 hours, p90 11 days. Other people merged the remaining 3.
- The Speed row on the ledger slide ("The trade I made", now in So what) compares the factory's own merges (`autoMerged`, 7 minutes) with one-commit PRs I merged: 221 PRs, median 7.8 hours (`humanOne`). Two or more commits, from Repair or conflict rework: 93 PRs, median 21.7 hours (`humanRepaired`); this is in the notes only.
- Across every merger, factory merges included: one-commit PRs (255), median 5.3 hours; PRs with two or more commits (106), median 21 hours. Extra commits are a proxy for Repair rounds and conflict rework. Larger changes need more rounds, so this does not isolate the cost of Review.
- Times are wall clock, including nights and weekends.
- The earlier file, `data/factory/speed-2026-11-23.json` (15 August to 23 November, 350 PRs), stays for the spare speed slide.

## E22. Factory snapshot, 1 December 2026

- `data/factory/agent-2026-11-30.json` holds aggregates only. It covers 15 August to 29 November 2026, UTC. The file's `to` is exclusive: 30 November 00:00 UTC.
- `scripts/refresh-factory-snapshot.ts` produced it. The script makes read-only calls only: dashboard API GETs and one read-only Journal connection on Hogwild. It stops if the Journal openings, `mergedBySource`, `days` or `byScore` do not reconcile. Details are in `data/factory/refresh-report.md`; ignore that report's "New snapshot" table, which describes a different window.
- Validation baseline: `data/factory/agent-2026-11-24.json` (15 August to 23 November, Payback 17 to 23 November). A rerun of the script on that window matches it exactly for openings, merges, `days`, `mergedBySource`, `findingScores`, `stats` and the Payback roles. Four small differences have known causes: the read date, the Payback day count, two `wastedPercent` values that settled later, and gate projections that changed after the window end. The old file says 8 Payback days; 17 to 23 November is 7. See the report.
- Openings and merges come from the Journal. An opening is a published issue work or baseline repair PR. A merge reads the PR's current revision. 603 of the 641 openings have a matched PR, and 547 merged. The factory published Review fixes on 96 merged PRs and resolved conflicts on 37.
- The same query reproduces the earlier snapshot at its 19 November cutoff: 584 openings, 546 matched PRs, and 509 merges.
- Daily fixes, conflicts, and findings come from Stats. Per-step run counts come from the Stats work table: 1,155 triage runs, 886 issue work runs, 8,107 Review runs.
- 26 and 27 November show zero openings, merges, fixes, conflicts and findings in `days`. 28 November shows 7 conflict resolutions and 1 finding only. Stats and the Journal agree on this. The window totals include these days.
- Payback counts agent turns from 17 November, when turn tracking started. The first turn was at 08:33 UTC. Prices are API list rates checked on 17 November.
- `payback.roles` and `payback.routinesEstimatedUsd` break down the same 17 to 29 November UTC Payback window (13 calendar days, 3,347 turns, US$1,479.88 API list equivalent across 2,732 turns with usage), using pull request outcomes read on 1 December. Pre-merge Review (`US$1,106.37`) and Repair (`US$164.66`) take 86% of list-price spend. Routines (`US$100.62`) and issue work (`US$37.95`) take 9%. Conflict resolution (`US$46.09`), baseline repair and triage take the remaining 5%. On the room reveal slide the split rounds to Review 75%, Repair 11%, routines 7%, issue work 3%, and the rest 4%. These are API list prices; Harlan pays flat plans. Review returns `MeasureFirst` because the Journal records no priced outcome for caught bugs.
- The Review comment on the "What I see before I merge" slide is Unhead PR #1104, captured on 24 November after the Status line change. [Unhead #1104](https://github.com/unjs/unhead/pull/1104)
- `mergedBySource` splits the 547 merges by where the work started. A merge counts for a routine when a routine Candidate names its pull request. Routines account for 379: daily check-ins 163, CI review 103, Sentry 41, dependency updates 48, other checks 24. The 107 GitHub issues had 53 issues filed by Harlan, 47 by other people, and 7 by the agent. The 61 base-branch repairs fixed a broken main branch before other work.
- Routine runs count runs scheduled from 15 August to 29 November: 1,708 runs, 1,504 completed, 573 candidate issues. Sentry ran as its own routine before the daily check-in took it over.
- Claude Code `/ship` and scheduled task behaviour on the "Start with what your tools already ship" slide comes from the Claude Code docs, read on 24 November. [/ship and /steward](https://code.claude.com/docs/en/ship-command) · [Scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks)
- `findingScores` counts Review findings from runs completed 29 September to 29 November. Impact scoring started on 29 September. Each finding counts once per PR, by fingerprint or summary, at its latest score. Findings above 80 block a merge under the Review contract. Review checked 3,415 PRs, not only factory PRs: 2,099 had a finding, and 378 had one above 80 (11%). Harlan chose 31 follow-ups for Repair.
- Two different findings counts appear on the slides. `findingScores.distinct` (11,710) counts every scored finding, blocking or follow-up, once per PR from 29 September; 785 of them block, so 93% do not. `stats.reviewFindings` (2,921) comes from Stats: it sums the blocking (`Open`) findings of each completed Review run from 15 August, so a finding that survives a re-Review counts again, and follow-ups are left out. Runs before 29 September carry no impact score. For scale, Stats records 2,401 blocked Review runs. The Stats definition is in the Harlan GitHub Agent source (`src/stats.ts`, `src/store.ts`). The `findingScores` definition comes from this section; its query is not in the repository.
- Stats also counts 807 changed PRs, 1,106 fixes pushed after Review, and 417 conflict resolutions in the window.
- The factory merges PRs with the auto-merge label, which only low-judgement changes get: 44 public PRs (E21). A person merges everything else.

## E23. A worker that changed Git HEAD

- From the speaker's records; not in `data/`.
- The Service Incident on 22 October 2026 records a worker on Unlighthouse #456 that returned with Git HEAD different from its starting commit. The controller checked it before staging the patch and published no PR. The slide cites `createIssueWorktreeManager`, which is in the Harlan GitHub Agent source (`src/worktree.ts`). [Unlighthouse #456](https://github.com/harlan-zw/unlighthouse/issues/456)

## E24. Failed runs on one issue

- From the speaker's records; not in `data/`.
- Nuxt SEO Utils #138 took 19 attempts: 11 gave unusable issue work output, 7 gave unusable PR text, and the nineteenth opened a PR. The slide also cites Harlan Agent Kit #145, #151 and #183.

## E25. Prompts I kept typing

- `data/prompts/prompt-patterns-2026-12-01.json` holds aggregates only: pattern names, canonical phrasings, counts, rates, windows and caveats. It holds no messages, sessions or paths from the logs.
- Method: on 1 December 2026, a read-only script extracted the human instructions from Harlan's local agent logs: Claude CLI history, Claude session logs, Codex history and sessions, Gemini CLI and Antigravity. It removed tool results, system text, pasted content, automated and subagent sessions, cross-source duplicates and resume copies. Acknowledgements, slash commands and desktop reply-button clicks are separate buckets and are not counted. 73,484 instructions remain: 53,531 before the factory cutoff of 15 August 2026 and 19,953 from that date.
- Messages are normalised (lower case; URLs, numbers, paths and code become placeholders) and grouped by about 35 keyword intents plus fuzzy clusters (MinHash, Jaccard 0.5), which catch typo variants. A message can match more than one pattern, so counts overlap.
- The `kept` field holds "Short" counts: pre-factory matches of 8 words or fewer, which are almost all direct commands. "whats next" 507, "fix all" 424, "use my pr skill" 312, "fix lint issues" 268, "did we over engineer this?" 49. The amber row is different: every matching message of any length for "do an adversarial review", 1 to 14 August 2026: 68 (19.8 per 1,000). The typo is in the most common phrasing.
- The "From chores to calls" slide shows rates per 1,000 instructions, before and after the cutoff, across all sources. "merged" went from 2.8 to 70.5; "merge when ready" from 2.2 to 32.9. Codex only: 10.7 to 76 and 4.1 to 30. CI fixes (6.2 to 13.5), conflicts (4 to 10.4) and review requests (5.6 to 7.6) held level or rose; in Codex alone, review requests fell from 10.4 to 8.3.
- Coverage: no messages in any source for August 2025, November 2025, or 15 October to 16 November 2026. July and September 2025 hold only a few test prompts. Claude desktop sessions before 17 November 2026 were lost to retention, and the Claude CLI history does not record them.
- Caveats: the source mix changes at the cutoff. Pre-factory data is about 84% Claude CLI history; post-factory data is mostly Codex, plus Claude desktop and Antigravity from late November, so the Codex-only rates are the check. Compare rates, not totals: about 11 months before, about 3.5 months after with a one-month hole. Pattern precision ranges from about 40% to 100% on eyeball samples of 20 to 25 messages. Months are UTC.
- "do an adversarial review" fell to 0 of 3,941 instructions from 17 to 30 November. That point follows the data gap and comes from different tools, so it is suggestive only. It is not on a slide.

- The "Babysitting PRs, CI and check-ins" slide counts chores, split by tool. `scripts/count-chore-prompts.ts` reads the local mined log (`raw.jsonl`) and prints aggregates only; it embeds no log text. Rule: prompts typed by hand (kind `human`) with a timestamp before 15 August 2026. Slash commands and automated or tool-started sessions are left out. Lines of pasted tool output (lint and build errors, stack frames) are dropped. A prompt counts once for a chore when any remaining line matches; it can count for more than one chore.
- Codex logs most prompts twice, in its history file and a session log. The script keeps one copy: same tool, same session, same text, within ten minutes. 57,919 pre-factory prompts remain.
- Totals, Claude Code + Codex (+ Gemini CLI): make a PR 489 (412 + 77), adversarial review 112 (17 + 95), rebase or fix conflicts 104 (59 + 43 + 2), failing CI 179 (144 + 29 + 6), fix lint 127 (64 + 45 + 18), address review comments 70 (63 + 7, mostly CodeRabbit). Gemini CLI adds 26 matches; the slide names them in the footnote only. Source: `data/prompts/prompt-patterns-2026-12-01.json`, field `chores.rows[].byTool`.
- Claude Code here is the Claude CLI history (from 30 September 2025). Typed Codex prompts start on 26 March 2026, so the Codex column covers under five months.
- Samples: 8 random matches per row, read on 1 December 2026. About 1 in 8 sampled failing CI and fix lint matches is pasted text or a checklist line; the other rows sampled clean.
- An earlier version of this slide counted matching lines, kept both Codex copies and kept tool-started sessions: 574, 347, 230, 213, 191 and 86. Those numbers are retired.
- Babysitting sweep, 2 December 2026: `scripts/count-chore-prompts.ts` gained four chores after a sweep for other repeated requests: nudge the agent (`continue` and similar as the whole line, 1,225), watch CI (243), push it up (180) and check Sentry (83). Ten random matches of each were read: watch CI 10 of 10 real; push and Sentry about 8 of 10. Analytics, support, email, deploy, release and retry were dropped because their samples were mostly product work. Slide 7 shows one total per chore across Claude Code, Codex and Gemini CLI.

## E26. Review off, 26 to 28 November 2026

- `data/github/harlan-prs-2026-11.json` holds Harlan's own merged PRs per day, 17 to 30 November 2026, with median (p50) and p90 open-to-merge minutes, plus two window summaries. `scripts/refresh-harlan-prs.ts` produced it through `agent-gh` on 1 December 2026, from GitHub search: author `harlan-zw`, merged, public repositories only, one search per UTC day, each checked against the search total.
- Review on, 17 to 25 November: 491 PRs, 54.6 a day, median 38 minutes, p90 578 minutes (9.6 hours). Review off, 26 to 28 November: 174 PRs, 58 a day, median 14 minutes, p90 339 minutes (5.6 hours).
- Scope: Harlan's own PRs, most of them driven with agents. Review checks PRs from every author, so it gated these PRs too. Private repositories are not in the data.
- The factory opened and merged no PRs from 26 to 28 November (E22), so factory PRs do not explain the change.
- Escaped bugs are not measured. Harlan reports nothing broken so far. Three days is a short window, and times are wall clock.

## E27. One rogue night, 20 August 2026

- From the speaker's records; not in `data/`.
- At 20:58 (config backup), Harlan added the whole `nuxt` org to the factory's `allowed_owners`, so it could work on nuxt/scripts with his own token; the org cannot install the GitHub App. The factory started reviewing and triaging other people's nuxt/nuxt.com PRs.
- At 22:51, Hugo from the Nuxt team asked on Discord whether this was normal, with a screenshot of dozens of nuxt/nuxt.com PRs updated within minutes. Harlan then added rate limits.
- `deck/public/sources/sydney/rogue-message-2026-08-20.png` is that message. Harlan approved showing Hugo's name and avatar. Other contributors' avatars in the PR list are blurred.

## E28. Issue intake, September to November 2026

- `data/github/issue-intake-2026-11.json` holds monthly issue counts for the same 39 public repositories and five groups as `data/github/sydney-issue-intake.json`. `scripts/refresh-issue-intake.ts` produced it through `agent-gh` on 1 December 2026, from GitHub issue search totals: issues only, no pull requests, complete UTC months.
- `data/github/pr-intake-2026-11.json` holds monthly pull request counts for the same repositories, groups and months. `scripts/refresh-issue-intake.ts --kind pr` produced it on 1 December 2026, from GitHub GraphQL search totals with the local `gh` login. It counts PRs from other people only. It excludes `harlan-zw`, `im-brundlefly`, the `harlan-github-agent` bot, `github-actions`, Renovate, and Dependabot. Raw totals: 185, 383, and 584. Nuxt team members open most Nuxt core PRs, so slide 7 replaces the Nuxt core count with Harlan's estimate of 10 PRs looked at each month. GitHub shows 1, 1, and 2 Nuxt core PRs a month that involve him. Slide totals: 80, 167, and 209.
- `data/github/pr-flow-2026-11.json` holds monthly issues, PRs and lead time from January 2025 to November 2026, for the public repositories I maintain (the intake list without the Nuxt team's `nuxt/` repositories). `scripts/refresh-pr-flow.ts` produced it on 2 December 2026 from GitHub GraphQL search with the local `gh` login. Issues count only other people; my own and the factory's issues do not count, because routines file many. `prsOpened` counts every PR opened by anyone but automation bots. Lead time is the median hours from a PR opening to its merge or close, for PRs closed that month. Monthly averages, 2025 / skills era (January to July 2026) / factory (September to November 2026): issues 30 / 39 / 32, PRs created 23 / 139 / 1,285, lead time 16 / 1.1 / 0.9 hours. Mean lead time went from 67 hours in 2025 to 24. Other people's PRs got slower: their monthly median lead time was 18 to 37 hours from September to November 2026. Slides 8 and 20 show the skills and factory eras through `WorkFlowChart`; the 2025-only view is spare slide 962. The old intake chart is spare slide 956.
- The file was fetched at 02:54 UTC on 1 December 2026; November uses `created:2026-11-01..2026-11-30`. A second November fetch at 03:42 UTC returned the same counts per group.
- September 273, October 408, November 208: an average of 296 a month. Nuxt core: 35, 76 and 67, an average of 59.
- The earlier file, `data/github/sydney-issue-intake.json` (August to October 2026, read 20 November), stays for reference.


## E29. npm downloads, November 2026

- `data/npm/downloads-2026-11.json` holds npm downloads for 1 to 30 Nov 2026 for the same 190 packages as the earlier snapshots. It feeds "What I maintain".
- Produced with `scripts/refresh-npm.ts --to 2026-11-30 --days 30 --fill-last-day true` on 1 Dec 2026.
- npm had not published 30 Nov when it was fetched. For the 164 packages that showed 0 that day, 30 Nov repeats 29 Nov. The file lists them under `estimated`.
- Headlines: Unhead 29,986,375; Nuxt 14,209,239; Nuxt SEO (9 packages) 9,427,249; 156 other packages 13,238,811.

## E30. Factory architecture diagram, 1 December 2026

- `deck/public/factory/index.html` is an archify 3.3.0 render of `deck/public/factory/factory.architecture.json`. archify came from skilld.dev: `tt-a1i/archify/archify` at commit `7a3dc70`.
- The spec was seeded fresh from the service wiring in `packages/harlan-github-agent/src/service.ts` at harlan-agent-kit `5326a594`. It replaces the September 2026 diagram, which drew 17 components at `ca1cb363`.
- It draws 38 components: GitHub reads and webhooks, the Poller and Journal, triage, Approval, Routines, the Scheduler, Agent selection, three Agent providers, the Agent workers and worktrees, Review status, Publication, Auto merge, Candidate and follow-up issues, Take Ownership, Incidents, the Dashboard, and GitHub writes.
- archify verified all 65 source ranges at `5326a594`. Most ranges cite the line that defines each component, not every behaviour on its arrows.
- 2 December 2026: the diagram gained Jev (TypeSafe AI's cheap classification model) and brand marks. Jev answers three quick calls before an Agent runs: route an issue (`issue-classification.ts`), skip Review for a prose-only PR (`pull-request-triage.ts`), and infra or bug for a failing check (`failure.ts`, used by `baseline-repair-worker.ts`). 39 components, 49 connections; finalize passed all four gates at the same revision.
- The model names and limits in the cards are the repository defaults in `agent-profile.ts`, except OpenCode. On 1 December 2026 Hogwild pinned OpenCode to `opencode-go/glm-5.3-flash` (Agent selection, read-only), so the diagram shows GLM 5.3 Flash.
- To regenerate from the repository root: `node <archify>/bin/archify.mjs finalize architecture deck/public/factory/factory.architecture.json deck/public/factory/index.html --repo-root <harlan-agent-kit> --quality showcase --json`.

## E31. Chore prompts before and after, and the factory's own PRs

- `data/prompts/chore-rates-2026-12-01.json` holds each of the six chores from E25 per 1,000 typed prompts, before and after 15 August 2026. `scripts/count-chore-prompts.ts --rates` produced it on 1 December 2026 with the same matching as E25. Its before counts match E25 exactly.
- The slide uses Codex-only rates, because Codex is the one tool with heavy use on both sides. Fix lint 5.6 to 0.2, adversarial review 11.8 to 6.4, conflicts 5.4 to 4.6, failing CI 3.6 to 3.7, review comments 0.9 to 1.7, make a PR 9.6 to 17.
- After the cutoff, prompts about building the factory's review, conflict and CI features match the same patterns, so the after rates run high. The pattern matching has the precision limits listed in E25.
- `data/factory/factory-prs-2026-12-01.json` counts squash merges that touched `packages/harlan-github-agent` in harlan-agent-kit, per week from 15 August to 30 November 2026, at revision `5326a594`. `scripts/count-factory-prs.ts` produced it from git history. 570 merged, 381 with a `fix` type. 19 of the commits on that path were authored by the factory's bot.

## E32. One afternoon on the factory's Timeline, 23 November 2026

- `data/factory/timeline-2026-11-23.json` holds the factory's Timeline history for 23 November 2026, 03:00 to 09:00 UTC (2 to 8 pm Sydney). It was read from `agent.harlanzw.com/api/timeline` in Harlan's signed-in browser on 1 December 2026.
- Kept: one row index per pull request, each agent run's work type, start and end minute, and outcome, plus webhook deliveries per minute. Dropped: repository names, numbers and titles.
- 187 runs across 50 pull requests: 123 Review, 35 Repair, 29 conflict resolution. 4,271 webhook deliveries in the six hours.
- The slide redraws that data in the deck's style. It is not a screenshot of the Timeline page.
- A seventh chore, "run a check-in", counts the check-in Skills I ran by hand. Unlike the other rows it also counts slash commands, because the check-in is a Skill run as `/daily-checkin`. Before the cutoff: 54 runs (52 daily-checkin, 2 sentry-checkin; 39 Claude Code, 15 Codex) on 24 days from 17 July to 14 August 2026. The other six rows are unchanged. After the cutoff the factory ran these as scheduled jobs; the after count includes prompts about building those jobs.
- The slide shows failing CI and fix lint as one row, "fix CI or lint" (306 before the cutoff: 208 Claude Code, 74 Codex), because both ask for passing checks. No prompt matched both. The phrasings now read "fix conflicts" and "resolve comments". The separate CI and lint rows remain in the data for the "Did I stop babysitting CI?" slide.

## E33. Tell it, skill it, automate it

- Dates come from the first appearance in the local mined prompt log (`~/scratch/prompt-mining/raw.jsonl`, aggregates only), checked on 1 December 2026.
- Pull requests: typed "make a PR" requests from 4 January 2026; first `/pr` on 15 January 2026.
- Review: first `/codex:adversarial-review` and first typed adversarial review both on 4 June 2026. The command ran 21 times, mostly in June; typed requests ran 357 times, mostly July and August. The adversarial-review skill was added to harlan-agent-kit on 13 August 2026, two days before the factory's first commit.
- Check-ins: first `/daily-checkin` on 17 July 2026, a request to create the skill. A typed "check in on site health" came first, on 10 June 2026; looser check-in requests appear from 30 May.
- The factory's Daily check runs at 8:40 Sydney time (E22).
- More rows for "An iterative process", from the same prompt log and from first commits:
  - Fixing CI: typed "github action build failing" on 10 December 2025. Baseline repair is in the factory's first commit (15 August 2026). The failed step and the last 80 log lines went into the prompt in harlan-agent-kit #164 (3 September). The `ci-review` skill arrived on 15 September.
  - Review code: the `review_read`, `review_search` and `review_proof` tools, harlan-agent-kit #456 (7 October). Its description: Review's one-test policy depended on prompts, so native tools could repeat proof attempts.
  - SEO: typed "lets do an SEO check in using nuxt seo pro mcp" on 22 April 2026. harlan-agent-kit #303 (16 September) added the `seo-review` skill, its `nuxtseo` CLI calls and the weekly Routine.
  - Copy: "does not come off as AI slop" on 5 December 2025; `/humanize-writing` first run on 1 July 2026. The factory's issue work inlined its rules from the first commit (15 August). Brundlefly's `im-part-human` arrived on 2 October and its sourced writing evals on 3 October (brundlefly #4).
  - Design: "make it look better" on 10 December 2025; `/nuxt-frontend-design-system` on 14 March 2026. `project-state.sh` arrived in harlan-agent-kit #326 (22 September). The factory does no design work.
  - Triage, cut from the slide: typed "triage my github issues" on 15 January 2026; the `issue-triage` command on 18 January; triage routing in the factory, #76 (28 August); the Jev classifier, #308 (21 September).
- `agent-gh`, harlan-agent-kit #400 (2 October 2026): agent reads spent Harlan's GitHub quota. It uses the machine account and refuses writes and credential fallback.
- `head-ci-finding.ts`, harlan-agent-kit #337 (22 September 2026): CI that failed after Review reached no agent, so nuxt/scripts#926 sat blocked with nothing queued.

## E34. Merges per month and per week, 2 December 2026

- `data/github/merges-2026-12-02.json` holds merged PRs in Harlan's repositories (public and private), skilld-dev, nuxt-modules og-image, robots and sitemap, unjs/unhead and nuxt/scripts. Everyone counts but automation bots. `scripts/count-merges.ts` produced it on 2 December 2026 from GitHub GraphQL search counts with the local `gh` login.
- 2025 averages 24 merges a month. Harlan pushed straight to main in 2025, so this undercounts. September to November 2026 average 2,317 a month. Weekly counts run from 5 January 2026.

## E35. Issues and PRs created, 2025 against September to November 2026

- `data/github/attention-2026-12-02.json` holds issues and PRs created across the same repositories, split by author, from `scripts/count-attention.ts` on 1 December 2026.
- From September to November 2026, 6,262 PRs carry Harlan's name. The factory opened PRs as `harlan-zw` until September 2026, so this includes factory work.

## E36. Factory PRs, 2 December 2026

- `data/factory/factory-prs-2026-12-02.json` counts squash merges that touched `packages/harlan-github-agent` from its first commit on 15 August 2026: 571. The talk rounds 109 days to 3.5 months.
- `data/factory/agent-2026-11-30.json` gained a daily `ciFixed` count from `scripts/refresh-factory-snapshot.ts`: 164 in total, 103 from ci-review and 61 from Baseline repair.

## E37. Measuring is difficult

- "Every number had a catch" uses E34 (merges), E35 (PRs under Harlan's name), E31 (adversarial review requests per 1,000 prompts: 1.9 to 6.2 across all tools, 11.8 to 6.4 for Codex alone) and E13 (US$948.92 at hosted rates).

## E38. PRs closed without a merge, 15 August to 30 November 2026

- `data/github/closed-prs-2026-12-02.json` counts PRs closed in the same repositories as E34, by the month they closed. `scripts/count-closed-prs.ts` produced it on 2 December 2026 from GitHub GraphQL search counts with the local `gh` login.
- Everyone but automation bots: 192 of 8,189 closed PRs closed without a merge (2.3%). By month: 44 of 1,091, 67 of 1,965, 45 of 2,869, and 36 of 2,264.
- The factory's own account alone: 5 of 21 in August (from 15 August), 27 of 310 in September, 7 of 196 in October, and 1 of 129 in November.
- The counts do not say who closed a PR or why.

## E39. The frontier moves quickly

- "My factory, shipped by someone else" dates each vendor feature from its official post or changelog, checked on 3 December 2026. The sources are in the slide's comment. The Claude Ship (23 November 2026), routines (14 April 2026), Agent Merge (28 October 2026), desktop CI auto-fix (20 February 2026) and Code Review (9 March 2026) pages were each read to confirm the date.
- Harlan's dates are first commits in harlan-agent-kit: issue work, Review and Baseline repair on 15 August 2026, Routines in #51 on 27 August, and PR watching in #408 on 5 October.
- The prompt log shows no use of `/ship`, `/schedule` or `/steward` up to 2 December 2026. Harlan noted on 24 November that `/ship` covers the factory's Review, Repair, conflict and PR-watching steps.
