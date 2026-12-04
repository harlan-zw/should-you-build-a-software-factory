<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import snapshot from '../../../data/factory/agent-2026-11-30.json'
import prs from '../../../data/github/harlan-prs-2026-11.json'

const click = useDeckClickCount()

const { payback } = snapshot
const byRole = new Map(payback.roles.map(role => [role.role, role]))
const reviewUsd = byRole.get('adversarial_review')!.estimatedUsd
const repairUsd = byRole.get('review_fix')!.estimatedUsd
const gateShare = Math.round((reviewUsd + repairUsd) / payback.estimatedUsd * 100)
const apiMonthlyUsd = Math.round(payback.estimatedUsd / payback.windowDays * 30 / 100) * 100
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const day = (iso: string) => date.format(new Date(iso))
const range = (from: string, to: string) => `${day(from).split(' ')[0]} to ${day(to)}`
/** Tenths of an hour, rounded down: 339 min reads 5.6 h, as in EVIDENCE.md E26. */
const hours = (minutes: number) => `${Math.floor(minutes / 6) / 10} h`

const on = prs.windows.find(window => window.id === 'reviewOn')!
const off = prs.windows.find(window => window.id === 'reviewOff')!

/** 17 to 28 Nov only: the days after Review came back on are a different question. */
const shown = prs.days.filter(entry => entry.date >= on.from && entry.date <= off.to)
const perCell = 10
const offAt = shown.findIndex(entry => entry.date === off.from)
const ticks = [0, offAt].map(index => ({ index, label: day(shown[index]!.date) }))

const sides = [
  { window: on, owner: 'neutral', label: 'Review on' },
  { window: off, owner: 'human', label: 'Review off' },
] as const

defineSlide({
  title: 'I turned Review off.',
  chapter: 'What went wrong',
  clicks: 2,
})
</script>

<template>
  <DeckHeading size="md">
    I turned Review off.
  </DeckHeading>
  <div v-if="click >= 1" class="off">
    <div class="medians">
      <DeckStat
        v-for="(side, index) in sides"
        :key="side.label"
        class="median deck-rise"
        :data-owner="side.owner"
        size="xl"
        :value="side.window.p50Minutes!"
        unit="min"
        :owner="side.owner"
        :style="{ '--i': index }"
      >
        <b>{{ side.label }}</b> · {{ range(side.window.from, side.window.to) }} · median open to merge · {{ Math.round(side.window.perDay) }} a day · p90 {{ hours(side.window.p90Minutes!) }}
      </DeckStat>
      <p v-if="click >= 2" class="yet deck-rise">
        <span class="deck-label">Anything broken?</span>
        Not yet.
      </p>
    </div>
    <figure class="m-0 grid gap-[var(--deck-s-4)] deck-rise" :style="{ '--i': 2 }">
      <DeckCellHistogram
        class="daily"
        owner="neutral"
        :values="shown.map(entry => entry.merged)"
        :per="perCell"
        axis
        :ticks
        :marker="{ index: offAt, label: 'Review off' }"
        :label="`My merged PRs per day, ${range(on.from, off.to)}. Review off from ${day(off.from)}.`"
      />
      <figcaption class="quota deck-label">
        <b>{{ gateShare }}% of quota</b> went to Review + Repair · ~US{{ dollars.format(apiMonthlyUsd) }}/mo at API prices (~$100 to $150/mo on subscriptions)
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.off {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: var(--deck-s-8);
}

.medians {
  display: grid;
  gap: var(--deck-s-6);
}

.median :deep(.deck-label) {
  max-width: 34em;
}

.median :deep(.deck-label b) {
  color: var(--ui-text-highlighted);
}

.median[data-owner='human'] :deep(.deck-fig),
.median[data-owner='human'] :deep(.deck-label b) {
  color: var(--tone);
}

.median[data-owner='neutral'] :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

.yet {
  display: grid;
  gap: var(--deck-s-1);
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
}

.daily {
  --cell: 40px;
  --gap-x: var(--deck-s-2);
  --gap-y: 4px;
}

.quota {
  max-width: 34em;
  color: var(--ui-text-toned);
}

.quota b {
  color: var(--ui-text-highlighted);
}
</style>
