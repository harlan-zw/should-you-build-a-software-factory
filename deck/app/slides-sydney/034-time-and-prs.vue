<script setup lang="ts">
import { defineSlide } from '#imports'
import build from '../../../data/factory/factory-prs-2026-12-02.json'

/**
 * How long the factory has been in the making, and how many PRs it took.
 * Day one is the first commit of packages/harlan-github-agent (15 August 2026). The count is every
 * squash merge that touched the package up to the snapshot (scripts/count-factory-prs.ts).
 */
const started = new Date(`${build.from}T00:00:00Z`)
const snapshot = new Date(`${build.generated}T00:00:00Z`)
const lastDay = new Date(snapshot.getTime() - 86_400_000)
const days = Math.round((lastDay.getTime() - started.getTime()) / 86_400_000)
/** Months, rounded down to the nearest half: 109 days is 3.5 months. */
const months = Math.floor(days / 30.44 * 2) / 2

const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const number = new Intl.NumberFormat('en-AU')

defineSlide({
  title: 'Effort to build',
  layout: 'hero',
  chapter: 'So what',
})
</script>

<template>
  <div class="built">
    <h2 class="title deck-rise">
      Effort to build
    </h2>
    <p class="dates deck-rise">
      {{ date.format(started) }}
      <UIcon name="i-lucide-arrow-right" class="arrow" aria-hidden="true" />
      {{ date.format(lastDay) }}
    </p>
    <div class="figures">
      <p class="figure deck-rise" :style="{ '--i': 1 }">
        <b class="deck-fig">{{ number.format(months) }}</b>
        <span>months</span>
      </p>
      <p class="figure deck-rise" :style="{ '--i': 2 }">
        <b class="deck-fig">{{ number.format(build.merged) }}</b>
        <span>Merged PRs</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.built {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-6);
  text-align: center;
}

.title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.dates {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-5);
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: 620;
}

.arrow {
  color: var(--ui-text-dimmed);
}

.figures {
  display: flex;
  gap: var(--deck-s-9, 120px);
}

.figure {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-2);
}

/* Both numbers are my work on the factory, so they carry my colour. */
.figure b {
  color: var(--deck-human);
  font-size: var(--deck-fs-hero);
  line-height: 1;
}

.figure span {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
}
</style>
