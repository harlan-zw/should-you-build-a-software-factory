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
