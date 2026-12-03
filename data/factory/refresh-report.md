# Factory snapshot refresh, 1 December 2026

> The slides use `agent-2026-11-30.json`: 15 Aug to 29 Nov, Payback 17 to 29 Nov, complete UTC days only. It was produced with `--to 2026-11-30 --payback-to 2026-11-30`. The "new" figures further down describe an earlier run that read into the unfinished 30 Nov; that file was not kept.

Script: `scripts/refresh-factory-snapshot.ts`. It reads only: two dashboard API GETs and one read-only Journal connection on Hogwild (`readOnly: true`, `PRAGMA query_only`, one read transaction).

```bash
node --experimental-strip-types scripts/refresh-factory-snapshot.ts \
  --from 2026-08-15 --to 2026-12-01 --payback-from 2026-11-17 --payback-to 2026-12-01 \
  --out data/factory/agent-2026-12-01.json --compare data/factory/agent-2026-11-24.json \
  --raw-dir ~/scratch/factory-refresh/new
```

Every `to` is exclusive, in UTC. The script stops if one of these checks fails:

- Journal openings differ from Stats `openedPullRequests`, in total or on any day.
- `mergedBySource` or `days.merged` does not sum to `merged`.
- `byScore` does not sum to `distinct`, or its count above 80 differs from `blocking`.

## Validation: old window

Run: `--from 2026-08-15 --to 2026-11-24 --payback-from 2026-11-17 --payback-to 2026-11-24`, compared with `agent-2026-11-24.json`.

All other fields match exactly. This includes:

- Openings, merges, and merges per day.
- `mergedBySource`, with "52 mine, 46 others, 7 agent".
- `findingScores`, including every `byScore` pair.
- Payback totals and roles.
- `stats`, `days`, and the other `work` rows.

No merge in the old window changed. The text formatting matches line for line.

| Field | 24 Nov file | Rerun | Why |
| --- | --- | --- | --- |
| `source`, `payback.outcomesReadOn` | 24 Nov, 2026-11-28 | 1 Dec, 2026-12-01 | Read date. |
| `readAt`, `paybackFrom`, `paybackTo` | absent | added | New fields. They record the read time and the Payback window. |
| `payback.windowDays` | 8 | 7 | Correction. `to=2026-11-24` is exclusive, so 17 to 23 Nov is 7 days. The old value counted 24 Nov. |
| `payback.repair.wastedPercent` | 42 | 40 | Outcome settlement. These two values were read on 24 Nov. The roles block was read on 28 Nov and matches exactly (`useful` 150, 38, 23). The Payback API reports outcomes as they are now. So the 24 Nov values cannot be reproduced. |
| `payback.conflictResolution.wastedPercent` | 73 | 72 | Same as the row above. |
| `work.review.ready` / `blocked` | 4548 / 2257 | 4540 / 2265 | Gate projection updates. Stats prefers `review_gate_projections.outcome_tag` over the run outcome. Review runs did not change (7,649). 32 projections for runs in the window were updated after the window end (24 Nov 00:00 UTC): 23 now say Blocked and 9 say Ready. This is consistent with a net 8 runs moving from Ready to Blocked. |

## New snapshot: `agent-2026-12-01.json`

- Window: 15 Aug to 30 Nov 2026, UTC (`to` = 1 Dec). 108 days.
- Payback: 17 Nov to 30 Nov (`paybackTo` = 1 Dec). `windowDays` 14. The first turn was at 17 Nov 08:33 UTC.
- ⚠️ Read at 2026-11-30T16:31Z. 30 Nov UTC was still in progress, so that day is partial. A rerun after 1 Dec 00:00 UTC will change the numbers.
- ⚠️ 26 and 27 Nov show zero openings, merges, fixes, conflicts, and findings. 28 Nov shows only 7 conflicts and 1 finding. Stats and the Journal agree on this quiet period. Check why before you quote weekly rates.
- `readAt` is the Journal read time. The Stats response says `generatedAt` 2026-11-30T16:31:01Z, so all three sources were read within one minute.
- `followUpsChosenForRepair` stays at 31. The latest `logged_finding_requests` row is from 23 Nov 14:08 UTC, and the table holds 31 rows.

| Headline | 24 Nov file | New |
| --- | --- | --- |
| Merged | 531 | 570 |
| Openings (with PR) | 609 (571) | 648 (610) |
| Merged with Repair / conflict fix | 92 / 30 | 97 / 37 |
| Daily check-ins | 163 | 167 |
| CI review | 103 | 114 |
| Sentry | 41 | 41 |
| Dependency updates | 37 | 49 |
| Other checks (D1, SEO, perf, retros) | 23 | 30 |
| GitHub issues | 105 (52 mine, 46 others, 7 agent) | 107 (53 mine, 47 others, 7 agent) |
| Broken main branch | 59 | 62 |
| Routine merges, share | 367 of 531, 69.1% | 401 of 570, 70.4% |
| Payback total, list price | US$1,044.69, 7 days | US$1,563.19, 14 days |
| Gate share: Review + Repair | 88.2% (793.19 + 127.73) | 85.6% (1,167.34 + 171.14) |
| Routines + issue work share | 6.6% (52.27 + 16.87) | 9.5% (105.24 + 43.42) |
| Agent turns (with usage) | 2,448 (1,940) | 3,758 (2,918) |
| Repair / conflict turns wasted | 42% / 73% (read 24 Nov) | 42% / 69% |
| Distinct scored findings | 10,249 | 12,040 |
| Blocking (above 80) | 646 | 805 |
| Non-blocking | 93.7% | 93.3% |
| PRs reviewed (all authors) | 3,148 | 3,479 |
| PRs with a finding / blocked | 1,891 / 327 | 2,150 / 387 |
| Follow-ups chosen for Repair | 31 | 31 |
| Stats: changed PRs, fixes, conflicts, findings | 760, 1,039, 394, 2,759 | 814, 1,114, 424, 2,947 |
| Review runs | 7,649 | 8,229 |
| Routine runs / candidates | 1,604 / 540 | 1,719 / 580 |

## Definitions the script uses

These are the queries from the 24 Nov session, with only the dates as parameters.

- **Opening:** a Published publication command for an `issue_work` or `baseline_repair` task in the window.
- **Merge:** the opened PR's current revision has `mergedAt` before `to`.
- **Merged with Repair or conflict fix:** the PR has a Published `review_fix` or `resolve_conflict` publication before `to`.
- **Routine source:** a `Merged` routine Candidate created in the window names the PR's repository and number. The earliest Candidate wins.
- **GitHub issues:** issue work that no routine Candidate names. The issue author decides the split: `harlan-zw` counts as mine, `harlan-github-agent[bot]` counts as agent, and every other author counts as others.
- **findingScores:**
  - Scope: Review runs completed from 29 Sep to `to`.
  - Each Open or Logged finding counts once per PR, by fingerprint or summary, at its latest score.
  - `pullRequestsReviewed` counts every subject with a Review run in that range.
  - `followUpsChosenForRepair` counts `logged_finding_requests` in that range.
- **Payback:**
  - Source: the Payback API for the Payback window. `firstTurnAt` is the earliest `agent_turns.completed_at` in that window.
  - `routinesEstimatedUsd` sums every Routine kind.
  - `useful` is null when Payback reports no cost per useful outcome.
- **`illustrativeMonthlyPlanUsd`** (250) is a constant in the script. No source holds it.
- **`work`** comes from the Stats work table. `work.routine.runs` is the Stats count. The Journal counts runs by `scheduled_for`, which gave 1,606 for the old window.

## Not reproducible

- `wastedPercent` as read on 24 Nov: 42% and 73%. The rerun gives 40% and 72%.
- `work.review.ready` and `blocked` as read on 24 Nov: gate projections have changed since then.
