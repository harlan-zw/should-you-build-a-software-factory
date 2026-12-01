<script setup lang="ts">
import { defineSlide } from '#imports'

const outcomes = [
  { label: 'Unusable issue work output', count: 11, tone: 'fail' },
  { label: 'Unusable PR text', count: 7, tone: 'fail' },
  { label: 'PR opened', count: 1, tone: 'pass' },
] as const

/** Every attempt in one strip, one cell each. The last one opened the PR. A group starts where the outcome changes. */
const attempts = outcomes.flatMap((outcome, group) => Array.from({ length: outcome.count }, (_, index) => ({ tone: outcome.tone, starts: group > 0 && index === 0 })))

defineSlide({
  title: '18 failed runs. One PR.',
  chapter: 'Spare',
  loop: 'factory',
  notes: `Spare. Cut from the main run on 1 December 2026 after the story interview. Kept for its visual.

Point to the eighteen failures, then the one PR.

Say
Each mark is one attempt on the same issue. Eighteen failed. The nineteenth opened a PR. If I only count the PR, this looks like one successful job.

I limit retries and hand the issue back. An interrupted job is different. When a worker disappears, the factory can recover ownership after the lease expires and keep the issue's triage decision.

More runs also meant a bigger CI bill.

Source
Nuxt SEO Utils #138 and Harlan Agent Kit #145, #151, and #183. EVIDENCE.md E24.`,
})
</script>

<template>
  <DeckHeading size="md">
    <em>18</em> failed runs. One PR.
  </DeckHeading>
  <figure class="m-0 grid gap-[var(--deck-s-7)]">
    <ol class="strip" aria-label="19 attempts on one issue: 18 failed, 1 opened a PR">
      <li v-for="(attempt, index) in attempts" :key="index" class="attempt deck-rise" :data-tone="attempt.tone" :data-starts="attempt.starts || undefined" :style="{ '--i': index * 0.5 }" />
    </ol>
    <div class="breakdown deck-rise" :style="{ '--i': 6 }">
      <DeckStat v-for="outcome in outcomes" :key="outcome.label" size="lg" :label="outcome.label" :value="outcome.count" :data-tone="outcome.tone" />
    </div>
    <figcaption class="deck-source deck-rise" :style="{ '--i': 7 }">
      One issue · Nuxt SEO Utils #138
    </figcaption>
  </figure>
</template>

<style scoped>
/* One flat cell per attempt. Red failed, green passed. A wider gap marks where the outcome changes. */
.strip {
  display: flex;
  gap: var(--deck-s-2);
}

.attempt {
  flex: 1 1 0;
  aspect-ratio: 1;
}

.attempt[data-starts] {
  margin-left: var(--deck-s-4);
}

.attempt[data-tone='fail'] {
  background: var(--deck-fail);
}

.attempt[data-tone='pass'] {
  background: var(--deck-pass);
}

.breakdown {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-6);
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

/* The stat's swatch: the same cell as the strip, so each figure reads with its group. */
.breakdown > [data-tone] :deep(.deck-eyebrow) {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
}

.breakdown > [data-tone] :deep(.deck-eyebrow)::before {
  flex: none;
  width: 0.75em;
  height: 0.75em;
  background: var(--swatch);
  content: '';
}

.breakdown > [data-tone='fail'] {
  --swatch: var(--deck-fail);
}

.breakdown > [data-tone='pass'] {
  --swatch: var(--deck-pass);
}
</style>
