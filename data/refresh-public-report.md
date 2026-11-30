> Used by the slides: `data/npm/downloads-2026-11-30.json` (31 Oct to 29 Nov) and `data/factory/speed-2026-11-29.json` (cache cut at the end of 29 Nov). Not used: the issue intake refresh, because November was still partial when fetched; slide 6 keeps the complete Aug to Oct months.

# Public data refresh, 30 November 2026

Fetched 30 Nov 2026, 16:24 to 16:37 UTC. All date ranges are UTC.

⚠️ 30 Nov UTC was not over at fetch time. The speed window and the Nov issue month miss the rest of that day. Re-run the scripts after 1 Dec 00:00 UTC for a closed window. The scripts refuse to overwrite an existing output file, so delete the new file first.

## 1. Speed: `data/factory/speed-2026-11-30.json`

Factory PRs merged 15 Aug to 30 Nov 2026, public repositories, release PRs excluded.

- Searched: 396 PRs (old file: 370). Release PRs excluded: 20 (old: 20).
- Merged by others: 3 (BernardoPe 1, edevil 2), the same as the old window. Counted after the release exclusion.
- Every PR in the old set is still in the new set. The 26 added PRs merged from 24 Nov; I merged all 26, so `autoMerged` is unchanged.

| Group | Old count | Old p50 | New count | New p50 | Old p90 | New p90 |
| --- | --- | --- | --- | --- | --- | --- |
| all | 350 | 463 min (7.7 h) | 376 | 469 min (7.8 h) | 13490 | 11812 |
| oneCommit | 252 | 334 min (5.6 h) | 269 | 370 min (6.2 h) | 10501 | 7783 |
| repaired | 98 | 1267 min (21.1 h) | 107 | 1255 min (20.9 h) | 22115 | 18963 |
| autoMerged | 44 | 7 min | 44 | 7 min | 136 | 136 |
| humanMerged | 303 | 699 min (11.7 h) | 329 | 554 min (9.2 h) | 15890 | 15685 |
| humanOne | 218 | 475 min (7.9 h) | 235 | 475 min (7.9 h) | 13490 | 11812 |
| humanRepaired | 85 | 1502 min (25.0 h) | 94 | 1302 min (21.7 h) | 25123 | 24128 |

Method check: the stats function reproduces every group in `speed-2026-11-23.json` exactly from the old working files.

## 2. npm: `data/npm/downloads-2026-11-30.json`

30 days, 31 Oct to 29 Nov 2026 inclusive. Same 190 packages and repository mapping as `sydney-downloads.json`. Sums use the rules of slide 020.

| Row | Old (20 Oct to 18 Nov) | New (31 Oct to 29 Nov) | Change |
| --- | --- | --- | --- |
| Unhead | 27,752,811 | 29,870,787 | +7.6% |
| Nuxt | 13,383,054 | 14,168,043 | +5.9% |
| Nuxt SEO (9 packages) | 8,670,266 | 9,378,794 | +8.2% |
| Other packages (156) | 12,191,509 | 13,167,319 | +8.0% |

## 3. Issue intake: `data/github/issue-intake-2026-11-30.json`

Same 39 repositories and 5 groups. GitHub issue search totals, issues only.

| Month | Old total | New total | New by group (core, modules, Unhead, skilld, other) |
| --- | --- | --- | --- |
| Aug | 127 | not in window | |
| Sep | 273 | 273 | 35, 26, 36, 74, 102 |
| Oct | 408 | 408 | 76, 92, 36, 39, 165 |
| Nov | not in window | 208 (to 30 Nov 16:35 UTC) | 67, 64, 19, 8, 50 |

- Average per month: old 269 (Aug to Oct), new 296 (Sep to Nov).
- Nuxt core average: old 54, new 59.
- Sep and Oct re-fetch with no drift from the old file.

## Scripts

Run from the repository root with `node --experimental-strip-types`.

- `scripts/refresh-speed.ts`: `--from --to --cache <dir> --out <file>`; `--offline true` recomputes from the cache. Cache used: `~/scratch/factory-speed-2026-11-30/`.
- `scripts/refresh-npm.ts`: `--base --to --out`; `--summary <file>` prints the slide headlines.
- `scripts/refresh-issue-intake.ts`: `--base --months 2026-09,2026-10,2026-11 --out`; `--summary <file>` prints the slide headlines.

## Limits

- The npm package list was not re-derived from the npm maintainer search. New packages since 18 Nov are not counted.
