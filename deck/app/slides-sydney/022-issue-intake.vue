<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/github/sydney-issue-intake.json'

const format = new Intl.NumberFormat('en-AU')
const repoCount = snapshot.groups.reduce((total, group) => total + group.repos.length, 0)

/** Nuxt core is the focal group. The rest step down from violet to grey. */
const tones = [
  'var(--deck-factory)',
  'var(--ui-color-primary-500)',
  'var(--ui-color-primary-700)',
  'var(--ui-color-neutral-500)',
  'var(--ui-color-neutral-600)',
]
const groups = snapshot.groups.map((group, index) => ({ label: group.label, tone: tones[index]! }))
const months = snapshot.monthly.map((month) => {
  const total = month.groups.reduce((sum, count) => sum + count, 0)
  return { label: month.label, total, segments: month.groups.map((count, index) => ({ count, ...groups[index]! })) }
})
const max = 450
const average = months.reduce((total, month) => total + month.total, 0) / months.length
const coreAverage = snapshot.monthly.reduce((total, month) => total + month.groups[0]!, 0) / months.length

defineSlide({
  title: '269 new issues a month',
  chapter: 'My problem',
  notes: `2:00 → 2:35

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
    <em>{{ format.format(Math.round(average)) }}</em> new issues a month
  </DeckHeading>
  <div class="intake">
    <figure class="m-0 min-w-0 deck-rise">
      <figcaption class="mb-8 flex items-baseline justify-between">
        <span class="deck-label">Issues opened, by project group</span>
        <span class="deck-source">Aug to Oct 2026 · {{ repoCount }} public repos</span>
      </figcaption>
      <ul class="grid gap-7">
        <li v-for="(month, row) in months" :key="month.label" class="month">
          <span class="deck-label">{{ month.label }}</span>
          <div class="stack" :aria-label="`${month.label}: ${month.total} issues`">
            <span
              v-for="segment in month.segments"
              :key="segment.label"
              class="deck-grow"
              :style="{ 'width': `${segment.count / max * 100}%`, 'background': segment.tone, '--i': row }"
              :title="`${segment.label}: ${segment.count}`"
            />
          </div>
          <strong class="deck-num text-right text-[44px]">{{ format.format(month.total) }}</strong>
        </li>
      </ul>
      <ul class="legend">
        <li v-for="group in groups" :key="group.label">
          <span :style="{ background: group.tone }" aria-hidden="true" />
          {{ group.label }}
        </li>
      </ul>
    </figure>
    <div class="core deck-rise" :style="{ '--i': 2 }">
      <p class="deck-num text-[120px] text-[var(--deck-factory)]">
        {{ format.format(Math.round(coreAverage)) }}
      </p>
      <p class="mt-3 text-[36px] font-semibold text-highlighted">
        a month in Nuxt core
      </p>
      <p class="deck-label mt-5">
        Also covers Nuxt modules, Unhead, Skilld, and my other packages and sites.
      </p>
    </div>
  </div>
</template>

<style scoped>
.intake {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  align-items: end;
  gap: 96px;
}

.month {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr) 110px;
  align-items: center;
  gap: 24px;
}

.stack {
  display: flex;
  gap: 3px;
  height: 56px;
}

.stack span {
  height: 100%;
  border-radius: 6px;
  transform-origin: left;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  margin-top: 36px;
  padding-left: 104px;
  color: var(--ui-text-toned);
  font-size: 24px;
}

.legend li {
  display: flex;
  align-items: center;
  gap: 12px;
}

.legend span {
  width: 18px;
  height: 18px;
  border-radius: 4px;
}

.core {
  padding: 0 0 8px 56px;
  border-left: 1px solid var(--ui-border);
}
</style>
