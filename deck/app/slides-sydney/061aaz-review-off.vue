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

const date = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const day = (iso: string) => date.format(new Date(iso))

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
  title: 'Do we need to review PRs?',
  chapter: 'What next?',
  clicks: 2,
})
</script>

<template>
  <DeckHeading size="md">
    Do we need to review PRs?
  </DeckHeading>
  <div v-if="click >= 1" class="off">
    <div class="medians">
      <div class="stat-pair">
        <DeckStat
          v-for="(side, index) in sides"
          :key="side.label"
          class="median deck-rise"
          :data-owner="side.owner"
          size="xl"
          :label="side.label"
          :value="side.window.p50Minutes!"
          unit="min"
          :owner="side.owner"
          :style="{ '--i': index }"
        >
          median to merge · {{ Math.round(side.window.perDay) }}/day
        </DeckStat>
      </div>
      <p v-if="click >= 2" class="yet deck-rise">
        <span class="deck-label">Anything broken?</span>
        <strong>Not yet.</strong>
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
        :label="`Merged PRs per day. Review off from ${day(off.from)}.`"
      />
      <figcaption class="quota deck-label">
        <b>{{ gateShare }}% of token quota</b> went to Review + Repair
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
  gap: var(--deck-s-7);
}

.stat-pair {
  display: grid;
  gap: var(--deck-s-6);
}

.median[data-owner='human'] :deep(.deck-fig),
.median[data-owner='human'] :deep(.deck-eyebrow) {
  color: var(--tone);
}

.median[data-owner='neutral'] :deep(.deck-fig) {
  color: var(--ui-text-toned);
}

.yet {
  display: grid;
  gap: var(--deck-s-1);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.yet strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  line-height: 1.1;
}

.daily {
  --cell: 40px;
  --gap-x: var(--deck-s-2);
  --gap-y: 4px;
}

.quota {
  color: var(--ui-text-toned);
}

.quota b {
  color: var(--ui-text-highlighted);
}
</style>
