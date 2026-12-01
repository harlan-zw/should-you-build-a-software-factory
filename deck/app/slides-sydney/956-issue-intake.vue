<script setup lang="ts">
import { defineSlide } from '#imports'
import issues from '../../../data/github/issue-intake-2026-11.json'
import prs from '../../../data/github/pr-intake-2026-11.json'

const format = new Intl.NumberFormat('en-AU')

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
const groups = issues.groups.map((group, index) => ({ label: group.label, tone: tones[index]!, ...marks[index]! }))

/** One cell is ten items. Each group takes whole cells; its last cell carries the remainder. */
const perCell = 10

function stack(counts: number[]) {
  /** A group with nothing this month takes no cells. A zero span would still claim a grid column. */
  const segments = counts
    .map((count, index) => ({ count, span: Math.ceil(count / perCell), ...groups[index]! }))
    .filter(segment => segment.count > 0)
  return {
    total: counts.reduce((sum, count) => sum + count, 0),
    segments,
    used: segments.reduce((sum, segment) => sum + segment.span, 0),
  }
}

/**
 * Nuxt core PRs are mostly the Nuxt team's own work, not work that comes to me.
 * GitHub shows only 1 or 2 a month that involve me, and it cannot see the ones I only read.
 * So Nuxt core uses my estimate of the PRs I look at each month instead of the raw count.
 */
const nuxtCorePrsLookedAt = 10

/** Issues and outside PRs for each month, from the same repositories and groups. */
const stacked = issues.monthly.map((month, index) => ({
  label: month.label,
  kinds: [
    { label: 'Issues', ...stack(month.groups) },
    { label: 'PRs', ...stack(prs.monthly[index]!.groups.map((count, group) => group === 0 ? nuxtCorePrsLookedAt : count)) },
  ],
}))
/** Every bar shares one row of cells, one wider than the busiest bar. */
const cells = Math.max(...stacked.flatMap(month => month.kinds.map(kind => kind.used))) + 1
const months = stacked.map(month => ({ ...month, kinds: month.kinds.map(kind => ({ ...kind, empty: cells - kind.used })) }))

function averageOf(kind: number) {
  return Math.round(months.reduce((total, month) => total + month.kinds[kind]!.total, 0) / months.length)
}
const average = { issues: averageOf(0), prs: averageOf(1) }

defineSlide({
  title: '296 issues and 152 PRs a month',
  chapter: 'Why',
  notes: `1:15 → 1:35

Say the two averages once. Point to the PR bars growing each month.

Say
Across these public projects, about two hundred and ninety-six new issues open each month, and about a hundred and fifty pull requests from other people. That's what the repos see. I still decide what work I take on.

If asked
This is a frozen GitHub search snapshot of issues opened in September, October and November 2026, three complete UTC months: 273, 408 and 208. It covers 39 active public repositories. I used the GitHub origins from my pkg and sites checkouts in my own and maintained organisations. I also included the active public repositories in skilld-dev. The chart includes Nuxt core, Nuxt modules, Unhead, the Skilld projects, and my other packages and sites. It excludes forks, archived and private repositories, and unrelated clones. PRs count only other people's work: they exclude my accounts, the factory's bot, and automation bots. PRs per month on the slide are 80, 167 and 209. Nuxt core is an estimate of ten a month: the ones I look at. The raw Nuxt core counts were 115, 226 and 385, mostly the Nuxt team's own work; Daniel Roe opened 268 in November. GitHub shows only one or two a month that involve me. Counts cover repository intake. They do not represent assignments to me.

Sources
data/github/issue-intake-2026-11.json, data/github/pr-intake-2026-11.json and scripts/refresh-issue-intake.ts. GitHub search counts, read 1 December 2026.`,
})
</script>

<template>
  <DeckHeading size="md">
    {{ format.format(average.issues) }} issues and {{ format.format(average.prs) }} PRs a month
  </DeckHeading>
  <div class="intake">
    <figure class="m-0 min-w-0 deck-rise">
      <ul class="months">
        <li v-for="(month, row) in months" :key="month.label" class="month">
          <span class="deck-label month-label">{{ month.label }}</span>
          <template v-for="kind in month.kinds" :key="kind.label">
            <span class="kind">{{ kind.label }}</span>
            <div class="stack deck-grow" :style="{ '--cells': cells, '--i': row }" role="img" :aria-label="`${month.label}: ${kind.total} ${kind.label}`">
              <DeckCellBar
                v-for="segment in kind.segments"
                :key="segment.label"
                owner="neutral"
                :value="segment.count"
                :max="segment.span * perCell"
                :cells="segment.span"
                :label="`${segment.label}: ${segment.count}`"
                :style="{ 'gridColumn': `span ${segment.span}`, '--tone': segment.tone }"
                :title="`${segment.label}: ${segment.count}`"
              />
              <DeckCellBar v-if="kind.empty" owner="neutral" :value="0" :max="1" :cells="kind.empty" :style="{ gridColumn: `span ${kind.empty}` }" aria-hidden="true" />
            </div>
            <strong class="deck-fig total">{{ format.format(kind.total) }}</strong>
          </template>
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

.months {
  display: grid;
  gap: var(--deck-s-5);
}

.month {
  display: grid;
  grid-template-columns: 72px 128px minmax(0, 1fr) 110px;
  align-items: center;
  gap: var(--deck-s-2) var(--deck-s-4);
}

/* One month label covers its issues bar and its PRs bar. */
.month-label {
  grid-row: span 2;
}

.kind {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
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
  padding-left: calc(72px + 128px + var(--deck-s-4) * 2);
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
