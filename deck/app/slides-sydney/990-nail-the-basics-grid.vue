<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/**
 * The same ladder for every chore, from my own logs: first I told an agent,
 * then I made it a skill, then I wrapped it in code, then the factory did it on its own.
 * Tell and skill dates are the first time each one shows up in my agent history
 * (EVIDENCE.md E33). Code: agent-gh, read-only GitHub (harlan-agent-kit #400, 2 October 2026);
 * the factory's MCP Review tools
 * (review_read, review_search, review_proof; harlan-agent-kit, 7 October 2026);
 * nuxt-checkin, which the daily-checkin skill adopted on 15 September 2026 (#263).
 */
const rows = [
  {
    chore: 'Pull requests',
    tell: { text: 'make a pr', when: 'Jan 2026' },
    skill: { text: '/pr', when: 'Jan 2026' },
    cli: { text: 'agent-gh', when: 'Oct 2026' },
    auto: { text: 'Issue work opens it', when: 'Every ready issue' },
  },
  {
    chore: 'Review',
    tell: { text: 'do adverisal review of <url>', when: 'Jun 2026' },
    skill: { text: 'adversarial-review', when: 'Aug 2026' },
    cli: { text: 'review_proof', when: 'Oct 2026' },
    auto: { text: 'Review runs itself', when: 'On each new commit' },
  },
  {
    chore: 'Check-ins',
    tell: null,
    skill: { text: '/daily-checkin', when: 'Jul 2026' },
    cli: { text: 'nuxt-checkin', when: 'Sep 2026' },
    auto: { text: 'Daily check', when: 'Every morning, 8:40' },
  },
] as const

const columns = [
  { title: 'Tell an agent', owner: 'human' },
  { title: 'Make it a skill', owner: 'neutral' },
  { title: 'Wrap it in code', owner: 'neutral' },
  { title: 'Automate it', owner: 'factory' },
] as const

defineSlide({
  title: 'Nail the basics first',
  chapter: 'Spare',
  loop: 'factory',
  clicks: 3,
})
</script>

<template>
  <DeckHeading size="md">
    Nail the basics first
  </DeckHeading>
  <div class="ladder">
    <span />
    <h3 v-for="(column, index) in columns" :key="column.title" class="column deck-card-title" :data-owner="column.owner" :data-on="index <= click || undefined">
      <DeckOwnerMark :owner="column.owner" :size="28" />
      {{ column.title }}
    </h3>
    <template v-for="row in rows" :key="row.chore">
      <p class="chore">
        {{ row.chore }}
      </p>
      <div class="cell" data-on>
        <template v-if="row.tell">
          <q class="said" data-owner="human">{{ row.tell.text }}</q>
          <span class="when">{{ row.tell.when }}</span>
        </template>
        <span v-else class="none" aria-label="Started as a skill">—</span>
      </div>
      <div class="cell" :data-on="click >= 1 || undefined">
        <code class="skill">{{ row.skill.text }}</code>
        <span class="when">{{ row.skill.when }}</span>
      </div>
      <div class="cell" :data-on="click >= 2 || undefined">
        <code class="skill">{{ row.cli.text }}</code>
        <span class="when">{{ row.cli.when }}</span>
      </div>
      <div class="cell auto" :data-on="click >= 3 || undefined">
        <span class="job deck-tex" data-owner="factory" data-d="2" aria-hidden="true" />
        <strong>{{ row.auto.text }}</strong>
        <span class="when">{{ row.auto.when }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.ladder {
  display: grid;
  grid-template-columns: 220px repeat(2, minmax(0, 1fr)) minmax(0, 1.18fr) minmax(0, 1fr);
  gap: var(--deck-s-7) var(--deck-s-6);
  align-items: start;
}

.column {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  white-space: nowrap;
  color: var(--ui-text-highlighted);
}

.chore {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
  font-weight: 620;
  line-height: 1.1;
}

.cell {
  display: grid;
  gap: var(--deck-s-2);
}

/* Columns arrive one click at a time. */
.column,
.cell {
  opacity: 0;
  translate: 0 var(--deck-s-3);
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.column[data-on],
.cell[data-on] {
  opacity: 1;
  translate: 0 0;
}

.said {
  color: var(--tone);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
  line-height: 1.2;
}

.said::before,
.said::after {
  color: var(--ui-text-dimmed);
}

.skill {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
  line-height: 1.2;
}

.auto {
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--deck-s-3);
}

.auto strong {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 620;
  line-height: 1.2;
}

.auto .when {
  grid-column: 2;
}

.job {
  width: 24px;
  height: 24px;
  margin-top: 4px;
}

.when {
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-small);
}

.none {
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-lead);
}

@media (prefers-reduced-motion: reduce) {
  .column,
  .cell {
    transition: none;
  }
}
</style>
