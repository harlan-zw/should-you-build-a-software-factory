<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/github/sydney-issue-intake.json'

const format = new Intl.NumberFormat('en-AU')
const repoCount = snapshot.groups.reduce((total, group) => total + group.repos.length, 0)

/**
 * Issue intake is not the factory's work, so it carries no owner colour.
 * Nuxt core is the focal group in full ink. The rest step down in toned ink.
 */
const tones = [
  'var(--ui-text-highlighted)',
  'color-mix(in oklab, var(--ui-text-toned) 80%, transparent)',
  'color-mix(in oklab, var(--ui-text-toned) 58%, transparent)',
  'color-mix(in oklab, var(--ui-text-toned) 40%, transparent)',
  'color-mix(in oklab, var(--ui-text-toned) 26%, transparent)',
]
const groups = snapshot.groups.map((group, index) => ({ label: group.label, tone: tones[index]! }))

/** One cell is ten issues. Each group takes whole cells; its last cell carries the remainder. */
const perCell = 10
const stacked = snapshot.monthly.map((month) => {
  const segments = month.groups.map((count, index) => ({ count, span: Math.ceil(count / perCell), ...groups[index]! }))
  return {
    label: month.label,
    total: month.groups.reduce((sum, count) => sum + count, 0),
    segments,
    used: segments.reduce((sum, segment) => sum + segment.span, 0),
  }
})
/** Every month shares one row of cells, one wider than the busiest month. */
const cells = Math.max(...stacked.map(month => month.used)) + 1
const months = stacked.map(month => ({ ...month, empty: cells - month.used }))
const average = months.reduce((total, month) => total + month.total, 0) / months.length
const coreAverage = snapshot.monthly.reduce((total, month) => total + month.groups[0]!, 0) / months.length

defineSlide({
  title: '269 new issues a month',
  chapter: 'Out of credits',
  notes: `3:00 → 3:25

Say the average once. Point to the growth across the three months.

Say
Across these public projects, about two hundred and sixty-nine new issues opened each month. Nuxt core accounted for fifty-four. That’s the volume the repos see. I still have to decide what work I can take on. My scarce budget was attention.

If asked
This is a frozen GitHub search snapshot of issues opened from August to October 2026. It covers 39 active public repositories. I used the GitHub origins from my pkg and sites checkouts in my own and maintained organisations. I also included the active public repositories in skilld-dev. The chart includes Nuxt core, Nuxt modules, Unhead, the Skilld projects, and my other packages and sites. It excludes pull requests, forks, archived and private repositories, and unrelated clones. Counts cover repository intake. They do not represent assignments to me.

Sources
data/github/sydney-issue-intake.json. GitHub Search API counts, verified 20 November 2026.`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="md">
    {{ format.format(Math.round(average)) }} new issues a month
  </DeckHeading>
  <div class="intake">
    <figure class="m-0 min-w-0 deck-rise">
      <figcaption class="caption">
        <span class="deck-eyebrow">Issues opened, by project group</span>
        <span class="deck-source">Aug to Oct 2026 · {{ repoCount }} public repos</span>
      </figcaption>
      <ul class="months">
        <li v-for="(month, row) in months" :key="month.label" class="month">
          <span class="deck-label">{{ month.label }}</span>
          <div class="stack deck-grow" :style="{ '--cells': cells, '--i': row }" role="img" :aria-label="`${month.label}: ${month.total} issues`">
            <DeckCellBar
              v-for="segment in month.segments"
              :key="segment.label"
              owner="neutral"
              :value="segment.count"
              :max="segment.span * perCell"
              :cells="segment.span"
              :label="`${segment.label}: ${segment.count}`"
              :style="{ 'gridColumn': `span ${segment.span}`, '--tone': segment.tone }"
              :title="`${segment.label}: ${segment.count}`"
            />
            <DeckCellBar v-if="month.empty" owner="neutral" :value="0" :max="1" :cells="month.empty" :style="{ gridColumn: `span ${month.empty}` }" aria-hidden="true" />
          </div>
          <strong class="deck-fig total">{{ format.format(month.total) }}</strong>
        </li>
      </ul>
      <ul class="legend">
        <li v-for="group in groups" :key="group.label">
          <DeckChip owner="neutral" :style="{ '--tone': group.tone }">
            {{ group.label }}
          </DeckChip>
        </li>
      </ul>
    </figure>
    <div class="core deck-rise" :style="{ '--i': 2 }">
      <DeckStat size="lg" owner="neutral" :value="format.format(Math.round(coreAverage))" />
      <p class="deck-card-title">
        a month in Nuxt core
      </p>
      <p class="deck-label">
        Also covers Nuxt modules, Unhead, Skilld, and my other packages and sites.
      </p>
    </div>
  </div>
</template>

<style scoped>
.intake {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 2.1fr) minmax(0, 1fr);
  align-items: end;
  gap: var(--deck-s-8);
}

.caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--deck-s-5);
}

.months {
  display: grid;
  gap: var(--deck-s-5);
}

.month {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr) 110px;
  align-items: center;
  gap: var(--deck-s-4);
}

/* One grid of cells per month. Each group's bar spans its own cells, so every
   cell in the row lines up whatever group it belongs to. */
.stack {
  --cell-gap: 4px;
  --cell-h: 100%;

  display: grid;
  grid-template-columns: repeat(var(--cells), minmax(0, 1fr));
  gap: var(--cell-gap);
  /* Square cells: one cell plus its gap per column. */
  aspect-ratio: calc(var(--cells) * 1.25) / 1;
  transform-origin: left;
}

.total {
  font-size: var(--deck-fs-lead);
  text-align: right;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-2) var(--deck-s-3);
  margin-top: var(--deck-s-6);
  padding-left: calc(72px + var(--deck-s-4));
}

/* The swatch shows the group's own tone, the same as its cells. */
.legend li :deep(.chip .swatch) {
  background: var(--tone);
}

.core {
  display: grid;
  gap: var(--deck-s-3);
  padding: 0 0 var(--deck-s-1) var(--deck-s-7);
  border-left: 1px solid var(--ui-border);
}

.core .deck-label {
  margin-top: var(--deck-s-2);
  text-wrap: balance;
}
</style>
