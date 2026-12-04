<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()
const postMineVendors = new Set(['Agent Merge', 'Claude /ship'])

/**
 * Each part of my factory, against the vendor features that do the same job.
 * Vendor dates are first public availability from official posts and changelogs, checked on 3 December 2026:
 * Codex cloud 2025-05-16 (openai.com/index/introducing-codex); Copilot coding agent 2025-05-19
 * (github.blog changelog); Claude Code on the web 2025-10-20 (claude.com/blog/claude-code-on-the-web);
 * Copilot code review GA 2025-04-04 (github.blog changelog); Codex GitHub code review 2025-08-27 (Codex changelog);
 * Claude Code Review 2026-03-09 (claude.com/blog/code-review); Claude Code desktop CI auto-fix 2026-02-20
 * (claude.com/blog/preview-review-and-merge-with-claude-code); Copilot fixes a failing job 2026-05-18 (github.blog
 * changelog); Jules scheduled tasks 2025-12-10 (jules.google changelog); Codex Automations 2026-02-02 (Codex
 * changelog); Claude Code routines 2026-04-14 (claude.com, introducing routines); GitHub Agent Merge 2026-10-28
 * (github.blog changelog); Claude Ship and /ship 2026-11-23 (claude.com, introducing Claude Ship).
 * My dates are first commits in harlan-agent-kit: issue work, Review and Baseline repair in the factory's first
 * commit (2026-08-15), Routines #51 (2026-08-27), PR watching #408 (2026-10-05).
 */
type Who = 'vendor' | 'me'
const rows: { part: string, marks: { who: Who, date: string, label: string }[] }[] = [
  {
    part: 'Issue to PR',
    marks: [
      { who: 'vendor', date: '2025-05-16', label: 'Codex cloud' },
      { who: 'vendor', date: '2025-05-19', label: 'Copilot agent' },
      { who: 'vendor', date: '2025-10-20', label: 'Claude Code web' },
      { who: 'me', date: '2026-08-15', label: 'Mine' },
    ],
  },
  {
    part: 'Review',
    marks: [
      { who: 'vendor', date: '2025-04-04', label: 'Copilot review' },
      { who: 'vendor', date: '2025-08-27', label: 'Codex review' },
      { who: 'vendor', date: '2026-03-09', label: 'Claude Code Review' },
      { who: 'me', date: '2026-08-15', label: 'Mine' },
    ],
  },
  {
    part: 'Fix CI',
    marks: [
      { who: 'vendor', date: '2026-02-20', label: 'Claude CI auto-fix' },
      { who: 'vendor', date: '2026-05-18', label: 'Copilot CI fix' },
      { who: 'me', date: '2026-08-15', label: 'Mine' },
    ],
  },
  {
    part: 'Schedules',
    marks: [
      { who: 'vendor', date: '2025-12-10', label: 'Jules schedules' },
      { who: 'vendor', date: '2026-02-02', label: 'Codex Automations' },
      { who: 'vendor', date: '2026-04-14', label: 'Claude routines' },
      { who: 'me', date: '2026-08-27', label: 'Mine' },
    ],
  },
  {
    part: 'Watch to merge',
    marks: [
      { who: 'me', date: '2026-10-05', label: 'Mine' },
      { who: 'vendor', date: '2026-10-28', label: 'Agent Merge' },
      { who: 'vendor', date: '2026-11-23', label: 'Claude /ship' },
    ],
  },
]

const legend: { who: Who, title: string }[] = [
  { who: 'vendor', title: 'A vendor shipped it' },
  { who: 'me', title: 'I built it' },
]

/**
 * The date line runs from January 2025 to December 2026, at a fixed width so close marks can be nudged apart.
 * August to November 2026 get twice the width of an earlier month: that is where my dates and the latest releases sit.
 */
const trackWidth = 1340
const mark = 32
const months = Array.from({ length: 24 }, (_, index) => ({
  start: Date.UTC(2025, index, 1),
  end: Date.UTC(2025, index + 1, 1),
  weight: index >= 19 && index <= 22 ? 2.5 : 1,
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

type Lane = 'above' | 'below'
type Align = 'start' | 'end'
interface Placed { who: Who, label: string, left: number, lane: Lane, align: Align, from: number, to: number }

/** Label width at slide size: mono labels are about 12.6px a character. My own marks carry no label; the key names them. */
const labelWidth = (item: { who: Who, label: string }) => item.who === 'me' ? 0 : item.label.length * 12.6 + 8

/**
 * Each label goes above or below its mark, starting at the mark or ending at it. A row has at most
 * four marks, so every combination is tried and the one with no overlaps and the fewest end-aligned
 * or same-side neighbours wins. Marks a few days apart sit a mark's width apart.
 */
function place(marks: { who: Who, date: string, label: string }[]): Placed[] {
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
      const clear = option.from >= -40 && option.to <= trackWidth + 60 && picks.every(other => other.lane !== option.lane || option.to + 16 <= other.from || option.from >= other.to + 16)
      if (clear)
        search(index + 1, [...picks, option], cost + (option.align === 'end' ? 1 : 0) + (picks.at(-1)?.lane === option.lane ? 1 : 0))
    }
  }
  search(0, [], 0)
  const picks = best?.picks ?? marks.map((_, index) => optionsFor(index)[index % 2 ? 2 : 0]!)
  return marks.map((item, index) => ({ who: item.who, label: item.label, left: lefts[index]!, ...picks[index]! }))
}

const placed = rows.map(row => ({ part: row.part, marks: place(row.marks) }))

/** Years where they start, months only where the scale stretches. */
const ticks = [
  { date: '2025-01-01', label: '2025' },
  { date: '2025-07-01', label: 'Jul' },
  { date: '2026-01-01', label: '2026' },
  { date: '2026-08-01', label: 'Aug' },
  { date: '2026-10-01', label: 'Oct' },
  { date: '2026-12-01', label: 'Dec' },
].map(tick => ({ left: x(tick.date), label: tick.label }))
const factory = x('2026-08-15')

defineSlide({
  title: 'My moat lasted 3 weeks.',
  chapter: 'What went wrong',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    {{ click >= 1 ? 'My moat lasted 3 weeks.' : 'At least I beat them on one.' }}
  </DeckHeading>
  <div class="legend-row deck-rise">
    <ul class="legend" aria-label="Marks">
      <li v-for="item in legend" :key="item.who">
        <span class="mark" :data-who="item.who" aria-hidden="true"><span :class="{ 'deck-tex': item.who === 'vendor' }" data-d="3" /></span>
        {{ item.title }}
      </li>
    </ul>
    <p class="deck-label">
      4 of 5 existed before I started.
    </p>
  </div>
  <div class="chart deck-rise" :style="{ '--i': 1, '--track': `${trackWidth}px`, '--mark': `${mark}px` }">
    <span class="factory" :style="{ left: `${factory}px` }" aria-hidden="true">Factory</span>
    <template v-for="row in placed" :key="row.part">
      <p class="part">
        {{ row.part }}
      </p>
      <div class="track" role="list" :aria-label="row.part">
        <template v-for="item in row.marks" :key="`${item.label}-${item.left}`">
          <span
            v-if="click >= 1 || !postMineVendors.has(item.label)"
            class="point"
            :class="{ 'deck-rise': postMineVendors.has(item.label) }"
            role="listitem"
            :aria-label="item.label"
            :style="{ left: `${item.left}px` }"
          >
            <span class="mark" :data-who="item.who" aria-hidden="true"><span :class="{ 'deck-tex': item.who === 'vendor' }" data-d="3" /></span>
            <span v-if="item.who === 'vendor'" class="label" :data-lane="item.lane" :data-align="item.align" aria-hidden="true">{{ item.label }}</span>
          </span>
        </template>
      </div>
    </template>
    <span />
    <div class="axis" aria-hidden="true">
      <span v-for="tick in ticks" :key="tick.label" :style="{ left: `${tick.left}px` }">{{ tick.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.legend-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-6);
  margin-top: var(--deck-s-4);
}

.legend {
  display: flex;
  gap: var(--deck-s-7);
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
}

.legend li {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.legend .mark {
  width: 28px;
  height: 28px;
}

/* A vendor release wears the factory texture; my own build is flat amber. */
.mark {
  display: inline-grid;
  flex: none;
  width: var(--mark);
  height: var(--mark);
}

.mark > span {
  display: block;
}

.mark[data-who='vendor'] > span {
  --tone: var(--deck-factory);
}

.mark[data-who='me'] > span {
  background: var(--deck-human);
}

.chart {
  position: relative;
  display: grid;
  grid-template-columns: 1fr var(--track);
  align-items: center;
  row-gap: var(--deck-s-4);
  column-gap: var(--deck-s-5);
  margin-top: var(--deck-s-6);
}

.part {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  line-height: 1.05;
}

.track {
  position: relative;
  height: var(--mark);
  margin-block: 32px;
  border-bottom: 2px solid var(--ui-border);
}

.point {
  position: absolute;
  top: 0;
  display: flex;
}

.label {
  position: absolute;
  left: 0;
  padding-inline: 4px;
  background: var(--ui-bg);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
  line-height: 1;
  white-space: nowrap;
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
  white-space: nowrap;
}

/* The factory's first commit, as on the other timelines. */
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
