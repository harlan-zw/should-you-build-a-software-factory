<script setup lang="ts">
import { defineSlide } from '#imports'

const format = new Intl.NumberFormat('en-AU')
const jobMinutes = [
  { label: 'GitHub-hosted', value: 16_929, tone: 'color-mix(in oklab, var(--deck-factory) 40%, transparent)' },
  { label: 'Self-hosted', value: 31_313, tone: 'var(--deck-factory)' },
]
const totalMinutes = jobMinutes.reduce((sum, runner) => sum + runner.value, 0)
const hogwild = { jobMinutes: 110_700, githubHostedEquivalentUsd: 777.11 }
const usd = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' })

defineSlide({
  title: 'The CI bill took off',
  chapter: 'What it cost',
  loop: 'factory',
  notes: `11:10 → 12:00

Point to the Hogwild numbers. Then show the shared install.

Say
My GitHub Actions bill jumped. I moved jobs to my desktop, then Hogwild. Hogwild logged over a hundred thousand job minutes. At hosted rates, that’s about seven hundred and seventy-seven US dollars.

I cut repeated work too. Nuxt SEO’s PR checks share one dependency install. Then two heavy builds peaked together and the runner ran out of memory, so now heavy builds run one at a time.

Those are the costs with meters. So where did the money actually go?

If asked
The bill I remember was about US$100. The August chart samples five repositories and both self-hosted machines. August is undercounted. The Hogwild runner ledger covers 2 June to the 20 November snapshot. It recorded 110,700 job minutes. The dashboard rounds each job up before pricing it at US$0.006 per minute. The US$777.11 estimate excludes included minutes, public repo allowances, hardware, and power. At the time of the snapshot, 3 jobs were running and 10 were queued. The shared install describes the workflow change. Memory: the earlier runner had 60 GiB of RAM and container ceilings added up to 164 GiB. The recorded Nuxt SEO deploy peak was 10.7 GiB (E14, Nuxt SEO #753). The memory chart is a spare slide at the end.

Sources
EVIDENCE.md E13–E14.
Nuxt SEO PR #359 at ba0b1d9bb58. Further PR gate changes in #563 at 8685618aabd.
Hogwild status snapshot supplied on 20 November 2026. Calculation checked against src/runner-insights.ts.`,
})
</script>

<template>
  <DeckHeading size="md">
    The CI bill took off
  </DeckHeading>
  <div class="grid gap-14">
    <dl class="hero deck-rise">
      <div>
        <dt class="deck-label">
          Job minutes on Hogwild
        </dt>
        <dd class="deck-num text-[132px]">
          {{ format.format(hogwild.jobMinutes) }}
        </dd>
      </div>
      <div class="hero-equals" aria-hidden="true">
        =
      </div>
      <div>
        <dt class="deck-label">
          At GitHub-hosted Linux rates
        </dt>
        <dd class="deck-num text-[132px] text-[var(--deck-factory)]">
          US{{ usd.format(hogwild.githubHostedEquivalentUsd) }}
        </dd>
      </div>
    </dl>
    <p class="deck-source -mt-8 deck-rise" :style="{ '--i': 1 }">
      Hogwild runner ledger · 2 Jun to 20 Nov 2026 · excludes allowances, hardware and power
    </p>
    <div class="detail deck-rise" :style="{ '--i': 2 }">
      <figure class="m-0">
        <figcaption class="deck-label mb-5">
          August job minutes, five repos
        </figcaption>
        <div class="split" aria-hidden="true">
          <span v-for="runner in jobMinutes" :key="runner.label" class="deck-grow" :style="{ width: `${runner.value / totalMinutes * 100}%`, background: runner.tone }" />
        </div>
        <dl class="mt-5 grid grid-cols-2 gap-8">
          <div v-for="runner in jobMinutes" :key="runner.label">
            <dt class="deck-label">
              {{ runner.label }}
            </dt>
            <dd class="deck-num text-[44px]">
              {{ format.format(runner.value) }}
            </dd>
          </div>
        </dl>
      </figure>
      <div class="fix deck-panel">
        <p class="deck-source">
          Nuxt SEO PR #359
        </p>
        <p class="mt-2 text-[40px] font-semibold text-highlighted">
          One install per PR
        </p>
        <div class="mt-5 flex items-center gap-5 text-[30px]">
          <code class="deck-pill text-[26px] text-[var(--deck-factory)]">pnpm install</code>
          <DeckFlowLink />
          <span>Tests and type checks</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr);
  align-items: end;
  gap: 56px;
}

.hero dd {
  margin-top: 12px;
}

.hero-equals {
  padding-bottom: 20px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 96px;
  line-height: 1;
}

.detail {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 80px;
  padding-top: 48px;
  border-top: 1px solid var(--ui-border);
}

.split {
  display: flex;
  gap: 4px;
  height: 36px;
}

.split span {
  border-radius: 6px;
  transform-origin: left;
}

.fix {
  padding: 36px 40px;
}
</style>
