<script setup lang="ts">
import { defineSlide } from '#imports'

const format = new Intl.NumberFormat('en-AU')
/** Hogwild runner ledger, read from its dashboard on 2 December 2026 (EVIDENCE.md: 131,124.1 min / US$948.92). */
const hogwild = { jobMinutes: 131_124, githubHostedEquivalentUsd: 949 }
const usd = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })

defineSlide({
  title: 'More PRs = more CI',
  chapter: 'What went wrong',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    More PRs = more CI
  </DeckHeading>
  <div class="hero deck-rise">
    <DeckStat size="xl" label="CI minutes" :value="format.format(hogwild.jobMinutes)" />
    <span class="op" aria-hidden="true">→</span>
    <DeckStat size="xl" label="GitHub-hosted" :value="`US${usd.format(hogwild.githubHostedEquivalentUsd)}`" />
  </div>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: flex-end;
  gap: var(--deck-s-7);
}

.op {
  padding-bottom: var(--deck-s-4);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-stat);
  line-height: 1;
}
</style>
