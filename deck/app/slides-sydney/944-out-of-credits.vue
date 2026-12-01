<script setup lang="ts">
import { defineSlide } from '#imports'

/** PRs waiting with no review. A count is not known, so the row only shows that they piled up. */
const waiting = 8

defineSlide({
  title: 'Out of credits.',
  layout: 'hero',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026. Kept for its visual.

Say the line. Point at the zero, then the row of PRs.

Say
I was using free CodeRabbit credits to review my PRs. Then they ran out. And I had PRs I wasn't confident in.

[your line: one more sentence on those PRs, if you want it]`,
})
</script>

<template>
  <div class="credits">
    <p class="line deck-rise">
      Out of credits.
    </p>
    <div class="state deck-rise" :style="{ '--i': 1 }">
      <DeckStat class="zero" size="xl" value="0" owner="neutral">
        CodeRabbit credits left
      </DeckStat>
      <div class="prs">
        <ul class="chips" aria-label="Open PRs with no review">
          <li v-for="n in waiting" :key="n" class="deck-fade" :style="{ '--i': n * 0.25 + 1 }">
            <DeckChip owner="neutral" mono size="small">
              PR
            </DeckChip>
          </li>
        </ul>
        <span class="deck-label">PRs I wasn't confident in</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.credits {
  display: grid;
  gap: var(--deck-s-8);
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.state {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: end;
  gap: var(--deck-s-8);
}

/* No credits is nobody's work, so the zero stays in toned ink. */
.zero :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

.prs {
  display: grid;
  gap: var(--deck-s-3);
  padding-left: var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-2);
}
</style>
