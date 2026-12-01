<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/github/issue-intake-2026-11.json'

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
/** Each group's mark in the legend: a project logo, or a generic package icon for the rest. */
const marks = [
  { logo: 'nuxt.svg' },
  { logo: 'nuxt-seo.png' },
  { logo: 'unhead.svg' },
  { logo: 'skilld.svg' },
  { icon: 'i-lucide-package' },
]
const groups = snapshot.groups.map((group, index) => ({ label: group.label, tone: tones[index]!, ...marks[index]! }))
const range = `${snapshot.monthly[0]!.label} to ${snapshot.monthly.at(-1)!.label} ${snapshot.monthly.at(-1)!.to.slice(0, 4)}`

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

defineSlide({
  title: '296 new issues a month',
  chapter: 'Out of credits',
  notes: `2:10 → 2:35

Say the average once. Point to the busy October, then the quieter November.

Say
Across these public projects, about two hundred and ninety-six new issues opened each month. Nuxt core accounted for about fifty-nine of them. That's the volume the repos see. I still have to decide what work I can take on. My scarce budget was attention.

If asked
This is a frozen GitHub search snapshot of issues opened in September, October and November 2026, three complete UTC months: 273, 408 and 208. It covers 39 active public repositories. I used the GitHub origins from my pkg and sites checkouts in my own and maintained organisations. I also included the active public repositories in skilld-dev. The chart includes Nuxt core, Nuxt modules, Unhead, the Skilld projects, and my other packages and sites. It excludes pull requests, forks, archived and private repositories, and unrelated clones. Counts cover repository intake. They do not represent assignments to me.

Sources
data/github/issue-intake-2026-11.json and scripts/refresh-issue-intake.ts. GitHub Search API counts, read 1 December 2026.`,
})
</script>

<template>
  <DeckHeading size="md">
    {{ format.format(Math.round(average)) }} new issues a month
  </DeckHeading>
  <div class="intake">
    <figure class="m-0 min-w-0 deck-rise">
      <figcaption class="caption">
        <span class="deck-eyebrow">Issues opened, by project group</span>
        <span class="deck-source">{{ range }} · {{ repoCount }} public repos</span>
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
            <span class="group">
              <img v-if="group.logo" :src="`/sources/sydney/${group.logo}`" width="28" height="28" alt="">
              <UIcon v-else-if="group.icon" :name="group.icon" class="size-7" aria-hidden="true" />
              {{ group.label }}
            </span>
          </DeckChip>
        </li>
      </ul>
    </figure>
  </div>
</template>

<style scoped>
.intake {
  position: relative;
  display: grid;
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

.group {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
}

.group img {
  object-fit: contain;
}
</style>
