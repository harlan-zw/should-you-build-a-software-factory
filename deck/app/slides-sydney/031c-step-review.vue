<script setup lang="ts">
import { defineSlide } from '#imports'

/** Impact bands from the agent's GLOSSARY: > 80 blocks merge and triggers Repair. */
const bands: Array<{ cells: number, value: number, owner: 'neutral' | 'factory', range: string, meaning: string, fix?: boolean }> = [
  { cells: 8, value: 0, owner: 'neutral', range: '0 – 40', meaning: 'Ignored' },
  { cells: 8, value: 8, owner: 'neutral', range: '40 – 80', meaning: 'Follow-up' },
  { cells: 4, value: 4, owner: 'factory', range: '> 80', meaning: 'Requires a fix', fix: true },
]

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
    <div class="meter deck-rise">
      <div class="bands">
        <div v-for="(band, index) in bands" :key="band.range" class="band" :data-fix="band.fix || undefined">
          <DeckCellBar class="deck-grow" :style="{ '--i': index }" :owner="band.owner" :value="band.value" :max="band.cells" :cells="band.cells" :label="`${band.range}: ${band.meaning}`" />
          <div class="band-meta">
            <span class="band-range deck-fig">{{ band.range }}</span>
            <span class="band-meaning">{{ band.meaning }}</span>
          </div>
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
.meter {
  --cell-h: 28px;
  --cell-gap: 6px;
}

.bands {
  display: grid;
  grid-template-columns: 8fr 8fr 4fr;
  gap: var(--deck-s-4);
}

.band {
  display: grid;
  align-content: start;
  gap: var(--deck-s-3);
}

.band-meta {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-3);
}

.band-range {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
}

.band-meaning {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.band[data-fix] .band-range,
.band[data-fix] .band-meaning {
  color: var(--deck-factory);
}

.shots {
  display: grid;
  grid-template-columns: repeat(2, 720px);
  justify-content: center;
  align-items: start;
  gap: var(--deck-s-6);
}
</style>
