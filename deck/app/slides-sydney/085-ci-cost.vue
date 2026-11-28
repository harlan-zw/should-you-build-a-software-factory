<script setup lang="ts">
import { defineSlide } from '#imports'

const format = new Intl.NumberFormat('en-AU')
const jobMinutes = [
  { label: 'Hosted', value: 16_929, color: 'bg-primary/35' },
  { label: 'Self-hosted', value: 31_313, color: 'bg-primary/80' },
]
const totalMinutes = jobMinutes.reduce((sum, runner) => sum + runner.value, 0)
const hogwild = { jobMinutes: 110_700, githubHostedEquivalentUsd: 777.11 }
const usd = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' })

defineSlide({
  title: 'The CI bill took off',
  chapter: 'Issues I ran into',
  loop: 'factory',
  notes: `10:40 → 11:30

Point to the Hogwild numbers. Then show the shared install.

Say
My GitHub Actions bill jumped. I moved jobs to my desktop, then Hogwild. Hogwild logged over a hundred thousand job minutes. At hosted rates, that’s about seven hundred and seventy-seven US dollars.

I cut repeated work too. Nuxt SEO’s PR checks share one dependency install. Then the runner ran out of memory.

If asked
The bill I remember was about US$100. The August chart samples five repositories and both self-hosted machines. August is undercounted. The Hogwild runner ledger covers 2 June to the 20 November snapshot. It recorded 110,700 job minutes. The dashboard rounds each job up before pricing it at US$0.006 per minute. The US$777.11 estimate excludes included minutes, public repo allowances, hardware, and power. At the time of the snapshot, 3 jobs were running and 10 were queued. The shared install describes the workflow change.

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
  <div class="mx-auto grid w-full max-w-[1540px] gap-12">
    <figure class="m-0 border-b border-default pb-8">
      <figcaption class="mb-4 text-[27px] text-toned">
        Hogwild runner history · 2 Jun to 20 Nov
      </figcaption>
      <dl class="grid grid-cols-2 gap-8">
        <div class="grid gap-1">
          <dt class="text-[30px] text-toned">
            Self-hosted job minutes
          </dt>
          <dd class="order-first font-mono text-[68px] font-semibold leading-none text-highlighted">
            {{ format.format(hogwild.jobMinutes) }}
          </dd>
        </div>
        <div class="grid gap-1">
          <dt class="text-[30px] text-toned">
            Equivalent GitHub-hosted Linux cost
          </dt>
          <dd class="order-first font-mono text-[68px] font-semibold leading-none text-primary">
            US{{ usd.format(hogwild.githubHostedEquivalentUsd) }}
          </dd>
        </div>
      </dl>
    </figure>
    <div class="grid grid-cols-[1.1fr_1fr] items-start gap-16">
      <figure class="m-0">
        <figcaption class="mb-3 text-[26px] text-toned">
          August job minutes · five repos
        </figcaption>
        <dl class="mb-4 grid grid-cols-2 gap-8">
          <div v-for="runner in jobMinutes" :key="runner.label">
            <dt class="text-[26px] text-toned">
              {{ runner.label }}
            </dt>
            <dd class="font-mono text-[38px] font-semibold">
              {{ format.format(runner.value) }}
            </dd>
          </div>
        </dl>
        <div class="flex h-6 overflow-hidden bg-elevated" aria-hidden="true">
          <span
            v-for="runner in jobMinutes"
            :key="runner.label"
            :class="runner.color"
            :style="{ width: `${runner.value / totalMinutes * 100}%` }"
          />
        </div>
      </figure>
      <div class="border-l border-default pl-10">
        <p class="m-0 text-[26px] text-toned">
          Nuxt SEO PR #359
        </p>
        <p class="mb-4 mt-3 text-[36px] font-semibold">
          One install per PR
        </p>
        <div class="flex items-center gap-4 text-[27px]">
          <code class="font-mono text-primary">pnpm install</code>
          <UIcon name="i-lucide-arrow-right" class="size-8 shrink-0 text-primary" aria-hidden="true" />
          <span>Tests and type checks</span>
        </div>
      </div>
    </div>
  </div>
</template>
