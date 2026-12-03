<script setup lang="ts">
import { defineSlide } from '#imports'

/** Impact bands from the agent's GLOSSARY: Logged findings sit at 80 or below; below 40 is only counted. */
const bands = [
  { cells: 8, value: 0, owner: 'neutral', range: 'Below 40', meaning: 'Counted, never shown' },
  { cells: 8, value: 8, owner: 'neutral', range: '40 to 80', meaning: 'Follow-up, folded' },
  { cells: 4, value: 4, owner: 'factory', range: 'Above 80', meaning: 'Blocks merge; Repair fixes it' },
] as const

/** Hogwild's service-wide Auto merge bar, read 1 December 2026. */
const autoMergeBar = 95

defineSlide({
  title: 'Every finding gets a score',
  chapter: 'How',
  loop: 'review',
})
</script>

<template>
  <WorkflowStep step="Review" />
  <DeckHeading size="md">
    Every finding gets a score
  </DeckHeading>
  <div class="scores grid gap-[var(--deck-s-6)]">
    <div class="meters deck-rise">
      <div class="meter">
        <span class="deck-label">Finding impact</span>
        <div class="bands">
          <div v-for="(band, index) in bands" :key="band.range" class="band" :style="{ '--cells': band.cells }">
            <DeckCellBar class="deck-grow" :style="{ '--i': index }" :owner="band.owner" :value="band.value" :max="band.cells" :cells="band.cells" :label="`${band.range}: ${band.meaning}`" />
            <span class="band-range deck-fig">{{ band.range }}</span>
          </div>
        </div>
      </div>
      <div class="meter">
        <span class="deck-label">Review confidence</span>
        <div class="confidence">
          <DeckCellBar class="deck-grow" owner="factory" :value="94" :max="100" :cells="20" label="A READY Review at 94 out of 100" />
          <span class="bar-mark" data-owner="human" :style="{ left: `${autoMergeBar}%` }" aria-hidden="true" />
          <span class="band-range deck-fig">94 waits for me</span>
        </div>
      </div>
    </div>
    <div class="shots">
      <DeckShot
        src="/sources/sydney/review-finding-follow-up.png"
        alt="Review finding on harlan-nuxt pull request 238: Standalone Sentry clients lose release tags without a managed DSN, 65 out of 100, does not block merge. A checkbox asks an agent to verify and fix it."
        :width="1188"
        :height="758"
        url="github.com/harlan-zw/harlan-nuxt/pull/238"
        class="deck-rise"
        :style="{ '--i': 1 }"
      />
      <DeckShot
        src="/sources/sydney/review-finding-blocks.png"
        alt="Review finding on gscdump pull request 368: Fleet reports present partial weeks as verified, 84 out of 100, blocks merge. Repair is fixing this."
        :width="1188"
        :height="642"
        url="github.com/harlan-zw/gscdump/pull/368"
        class="deck-rise"
        :style="{ '--i': 2 }"
      />
    </div>
  </div>
</template>

<style scoped>
.meters {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--deck-s-8);
  --cell-h: 24px;
  --cell-gap: 5px;
}

.meter {
  display: grid;
  gap: var(--deck-s-3);
}

.bands {
  display: grid;
  grid-template-columns: 8fr 8fr 4fr;
  gap: var(--deck-s-4);
}

.band,
.confidence {
  position: relative;
  display: grid;
  align-content: start;
  gap: var(--deck-s-2);
}

.band-range {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
}

/* The bar Harlan set: the one amber mark on the slide. */
.bar-mark {
  position: absolute;
  top: calc(var(--deck-s-2) * -1);
  width: 4px;
  height: calc(var(--cell-h) + var(--deck-s-2) * 2);
  background: var(--tone);
  translate: -50% 0;
}

.confidence .deck-source[data-owner='human'] {
  color: var(--tone);
}

.shots {
  display: grid;
  grid-template-columns: repeat(2, 720px);
  justify-content: center;
  align-items: start;
  gap: var(--deck-s-6);
}
</style>
