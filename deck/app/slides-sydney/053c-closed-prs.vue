<script setup lang="ts">
import { defineSlide } from '#imports'
import closed from '../../../data/github/closed-prs-2026-12-02.json'

/**
 * Pull requests closed without a merge, against all closed, each month since the factory's first commit
 * (closed-prs-2026-12-02.json, scripts/count-closed-prs.ts). The factory's own account only; August
 * starts on 15 August. Before September it also opened PRs as me, and those are not counted here.
 * The share fell every month: either the work got better, or I closed less of it.
 */
const number = new Intl.NumberFormat('en-AU')
const monthLabel = new Intl.DateTimeFormat('en-AU', { month: 'short', timeZone: 'UTC' })
const months = closed.months.map((month) => {
  const total = month.factory.merged + month.factory.closedUnmerged
  return {
    month: month.month,
    label: monthLabel.format(new Date(`${month.month}-01T00:00:00Z`)),
    closed: month.factory.closedUnmerged,
    total,
    share: Math.round(month.factory.closedUnmerged / total * 100),
  }
})
const totalClosed = months.reduce((sum, month) => sum + month.closed, 0)
const total = months.reduce((sum, month) => sum + month.total, 0)

defineSlide({
  title: 'Factory PRs closed without a merge',
  chapter: 'Learnings',
})
</script>

<template>
  <DeckHeading size="md">
    <em>{{ number.format(totalClosed) }}</em> of {{ number.format(total) }} factory PRs closed without a merge
  </DeckHeading>
  <ol class="months">
    <li v-for="(month, index) in months" :key="month.month" class="month deck-rise" :style="{ '--i': index }">
      <span class="label">{{ month.label }}</span>
      <b class="deck-fig">{{ month.share }}%</b>
      <span class="count">{{ number.format(month.closed) }} of {{ number.format(month.total) }}</span>
    </li>
  </ol>
</template>

<style scoped>
.months {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-6);
  margin-top: var(--deck-s-9, 120px);
}

.month {
  display: grid;
  gap: var(--deck-s-3);
  padding-top: var(--deck-s-5);
  border-top: 2px solid var(--ui-border);
}

.label {
  color: var(--ui-text-toned);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
}

.month b {
  color: var(--deck-human);
  font-size: var(--deck-fs-stat-lg);
  line-height: 1;
}

.count {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
}
</style>
