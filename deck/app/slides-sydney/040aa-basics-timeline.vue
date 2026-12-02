<script setup lang="ts">
import type { LadderStep } from '~/components/LadderMark.vue'
import { defineSlide } from '#imports'

/**
 * Each chore's ladder on a date line. Dates: first appearance in my prompt log (EVIDENCE.md E33, kept
 * local) and first commits in harlan-agent-kit and brundlefly.
 * SEO: typed "lets do an SEO check in" 22 April (through the Nuxt SEO Pro MCP); one pull request
 * on 16 September added the seo-review skill, its nuxtseo CLI calls and the weekly Routine (#303),
 * which runs on Tuesdays in nuxtseo.com's routines.yml.
 * Review: typed 4 June; adversarial-review skill 13 August; Review in the factory 15 August;
 * review_proof (#456, 7 October).
 * Check-ins: typed "check in on site health" 10 June; /daily-checkin 17 July; daily-checkin Routine (#156, 3 September); nuxt-checkin (#263, 15 September).
 * Copy: "does not come off as AI slop" 5 December 2025; /humanize-writing 1 July; its rules in the
 * factory's issue work from the first commit (15 August); rebuilt as Brundlefly im-part-human
 * (2 October); Brundlefly's sourced writing evals (#4, 3 October).
 * Design: "make it look better" 10 December 2025; /nuxt-frontend-design-system 14 March;
 * project-state.sh, which reads the project before the skill picks a phase (#326, 22 September).
 * The factory does no design work.
 */
const rows: { chore: string, marks: { step: LadderStep, date: string, label: string }[] }[] = [
  {
    chore: 'Review',
    marks: [
      { step: 'tell', date: '2026-06-04', label: '“do adverisal review”' },
      { step: 'skill', date: '2026-08-13', label: 'adversarial-review' },
      { step: 'auto', date: '2026-08-15', label: 'Review runs itself' },
      { step: 'code', date: '2026-10-07', label: 'review_proof' },
    ],
  },
  {
    chore: 'Check-ins',
    marks: [
      { step: 'tell', date: '2026-06-10', label: '“check in on site health”' },
      { step: 'skill', date: '2026-07-17', label: '/daily-checkin' },
      { step: 'auto', date: '2026-09-03', label: 'Daily check' },
      { step: 'code', date: '2026-09-15', label: 'nuxt-checkin' },
    ],
  },
  {
    chore: 'SEO',
    marks: [
      { step: 'tell', date: '2026-04-22', label: '“lets do an SEO check in”' },
      { step: 'skill', date: '2026-09-16', label: '/seo-review' },
      { step: 'code', date: '2026-09-16', label: 'nuxtseo CLI' },
      { step: 'auto', date: '2026-09-16', label: 'Every Tuesday' },
    ],
  },
  {
    chore: 'Copy',
    marks: [
      { step: 'tell', date: '2025-12-05', label: '“does not come off as AI slop”' },
      { step: 'skill', date: '2026-07-01', label: '/humanize-writing' },
      { step: 'auto', date: '2026-08-15', label: 'Every PR' },
      { step: 'skill', date: '2026-10-02', label: '/im-part-human' },
      { step: 'code', date: '2026-10-03', label: 'writing evals' },
    ],
  },
  {
    chore: 'Design',
    marks: [
      { step: 'tell', date: '2025-12-10', label: '“make it look better”' },
      { step: 'skill', date: '2026-03-14', label: '/nuxt-frontend-design' },
      { step: 'code', date: '2026-09-22', label: 'project-state.sh' },
    ],
  },
]

const legend: { step: LadderStep, title: string }[] = [
  { step: 'tell', title: 'Knew what to ask for' },
  { step: 'skill', title: 'Made it a skill' },
  { step: 'auto', title: 'Automated it' },
  { step: 'code', title: 'Wrapped it in code' },
]

/**
 * The date line runs from December 2025 up to the snapshot, at a fixed width so close marks can be nudged apart.
 * The scale is not linear: most steps land after the factory started, so August to October get
 * three times the width of an earlier month. The month ticks show where the scale stretches.
 */
const trackWidth = 1340
const mark = 36
/** Months from December 2025 to November 2026, with their share of the width. */
const months = Array.from({ length: 12 }, (_, index) => ({
  start: Date.UTC(2025, 11 + index, 1),
  end: Date.UTC(2025, 12 + index, 1),
  weight: index >= 8 && index <= 10 ? 3 : 1,
}))
const totalWeight = months.reduce((total, month) => total + month.weight, 0)
function x(date: string) {
  const time = Date.parse(`${date}T00:00:00Z`)
  let before = 0
  for (const month of months) {
    if (time < month.end)
      return (before + month.weight * Math.max(0, time - month.start) / (month.end - month.start)) / totalWeight * trackWidth
    before += month.weight
  }
  return trackWidth
}

/** Marks a few days apart would overlap: each one sits at least a mark's width after the one before. */
type Lane = 'above' | 'below'
type Align = 'start' | 'end'
interface Placed { step: LadderStep, label: string, left: number, lane: Lane, align: Align, from: number, to: number }

/** Label width at slide size, measured: mono labels are about 12.6px a character, automation labels 11.5px. */
const labelWidth = (item: { step: LadderStep, label: string }) => item.label.length * (item.step === 'auto' ? 11.5 : 12.6) + 8

/**
 * Each label goes above or below its mark, starting at the mark or ending at it.
 * A row has at most five marks, so every combination is tried and the one with no overlaps
 * and the fewest end-aligned or same-side neighbours wins.
 */
function place(marks: { step: LadderStep, date: string, label: string }[]): Placed[] {
  const lefts = marks.reduce<number[]>((out, item) => [...out, Math.max(x(item.date) - mark / 2, out.length ? out.at(-1)! + mark + 6 : -Infinity)], [])
  const optionsFor = (index: number) => (['above', 'below'] as const).flatMap(lane => (['start', 'end'] as const).map((align) => {
    const left = lefts[index]!
    const width = labelWidth(marks[index]!)
    return { lane, align, from: align === 'start' ? left : left + mark - width, to: align === 'start' ? left + width : left + mark }
  }))
  let best: { cost: number, picks: ReturnType<typeof optionsFor> } | undefined
  const search = (index: number, picks: ReturnType<typeof optionsFor>, cost: number) => {
    if (best && cost >= best.cost)
      return
    if (index === marks.length) {
      best = { cost, picks }
      return
    }
    for (const option of optionsFor(index)) {
      const clear = option.from >= -40 && picks.every(other => other.lane !== option.lane || option.to + 16 <= other.from || option.from >= other.to + 16)
      if (clear)
        search(index + 1, [...picks, option], cost + (option.align === 'end' ? 1 : 0) + (picks.at(-1)?.lane === option.lane ? 1 : 0))
    }
  }
  search(0, [], 0)
  const picks = best?.picks ?? marks.map((_, index) => optionsFor(index)[index % 2 ? 2 : 0]!)
  return marks.map((item, index) => ({ step: item.step, label: item.label, left: lefts[index]!, ...picks[index]! }))
}

const placed = rows.map(row => ({ chore: row.chore, marks: place(row.marks) }))

const monthLabel = new Intl.DateTimeFormat('en-AU', { month: 'short', timeZone: 'UTC' })
const ticks = ['2025-12-01', '2026-02-01', '2026-04-01', '2026-06-01', '2026-08-01', '2026-09-01', '2026-10-01', '2026-11-01']
  .map(date => ({ left: x(date), label: monthLabel.format(new Date(date)) }))
const factory = x('2026-08-15')

defineSlide({
  title: 'An iterative process',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckHeading size="md">
    An iterative process
  </DeckHeading>
  <ul class="legend deck-rise" aria-label="Marks">
    <li v-for="item in legend" :key="item.step">
      <LadderMark :step="item.step" :size="28" />
      {{ item.title }}
    </li>
  </ul>
  <div class="chart deck-rise" :style="{ '--i': 1, '--track': `${trackWidth}px`, '--mark': `${mark}px` }">
    <span class="factory" :style="{ left: `${factory}px` }" aria-hidden="true">Factory</span>
    <template v-for="row in placed" :key="row.chore">
      <p class="chore">
        {{ row.chore }}
      </p>
      <div class="track" role="list" :aria-label="row.chore">
        <span v-for="item in row.marks" :key="`${item.step}-${item.left}`" class="point" role="listitem" :aria-label="item.label" :style="{ left: `${item.left}px` }">
          <LadderMark :step="item.step" :size="mark" />
          <span class="label" :data-lane="item.lane" :data-align="item.align" :data-step="item.step" aria-hidden="true">{{ item.label }}</span>
        </span>
      </div>
    </template>
    <span />
    <div class="axis" aria-hidden="true">
      <span v-for="tick in ticks" :key="tick.label" :style="{ left: `${tick.left}px` }">{{ tick.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.legend {
  display: flex;
  gap: var(--deck-s-7);
  margin-top: var(--deck-s-4);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
}

.legend li {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.chart {
  position: relative;
  display: grid;
  grid-template-columns: 1fr var(--track);
  align-items: center;
  row-gap: var(--deck-s-4);
  column-gap: var(--deck-s-5);
  margin-top: var(--deck-s-7);
}

.chore {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1;
}

.track {
  position: relative;
  height: var(--mark);
  margin-block: 34px;
  border-bottom: 2px solid var(--ui-border);
}

/* What I typed, the skill, the code and the automation, beside each mark. */
.label {
  position: absolute;
  left: 0;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
  line-height: 1;
  white-space: nowrap;
  padding-inline: 4px;
  background: var(--ui-bg);
}

.label[data-align='end'] {
  right: 0;
  left: auto;
}

.label[data-lane='above'] {
  bottom: calc(100% + 10px);
}

.label[data-lane='below'] {
  top: calc(100% + 12px);
}

.label[data-step='tell'] {
  color: var(--deck-human);
}

.label[data-step='skill'] {
  color: var(--ui-text-highlighted);
}

.label[data-step='auto'] {
  color: var(--deck-factory);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 620;
}

.point {
  position: absolute;
  top: 0;
  display: flex;
}

.axis {
  position: relative;
  height: 32px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.axis span {
  position: absolute;
  top: 0;
}

/* The factory's first commit, as on the merges chart. */
.factory {
  position: absolute;
  top: calc(var(--deck-s-6) * -1 - 8px);
  bottom: 40px;
  margin-left: calc(100% - var(--track));
  padding-left: var(--deck-s-2);
  border-left: 3px solid var(--deck-human);
  color: var(--deck-human);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}
</style>
