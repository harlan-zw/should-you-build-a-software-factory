<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/**
 * The same ladder for every chore, from my own logs: first I told an agent,
 * then I made it a skill, then the factory did it on its own. Dates are the
 * first time each one shows up in my agent history (EVIDENCE.md E33).
 */
const rows = [
  {
    chore: 'Pull requests',
    tell: { text: 'make a pr', when: 'Jan 2026' },
    skill: { text: '/pr', when: 'Jan 2026' },
    auto: { text: 'Issue work opens it', when: 'Every ready issue' },
  },
  {
    chore: 'Review',
    tell: { text: 'do adverisal review of <url>', when: 'Jun 2026' },
    skill: { text: 'adversarial-review', when: 'Aug 2026' },
    auto: { text: 'Review runs itself', when: 'On each new commit' },
  },
  {
    chore: 'Check-ins',
    tell: null,
    skill: { text: '/daily-checkin', when: 'Jul 2026' },
    auto: { text: 'Daily check', when: 'Every morning, 8:40' },
  },
] as const

const columns = [
  { title: 'Tell an agent', owner: 'human' },
  { title: 'Make it a skill', owner: 'neutral' },
  { title: 'Automate it', owner: 'factory' },
] as const

defineSlide({
  title: 'Tell it. Skill it. Automate it.',
  chapter: 'How',
  loop: 'factory',
  clicks: 2,
  notes: `4:35 → 5:15

Start on the first column. Click to add skills, click again to add the factory.

Say
Under all of that, it's simple. First, I told an agent. Make a PR. Do an adversarial review. Every time, by hand.
[click] Then I got sick of typing it, so I made it a skill. Slash PR. Slash adversarial review. Slash daily check-in.
[click] Then the factory did it without me. That's the whole idea: a software factory is what you build around the things you keep telling your agents to do.

If asked
The dates are the first time each one shows up in my agent history. I typed "make a PR" from 4 January and had a /pr skill by 15 January. Review started as a Codex plugin command in June, but I mostly typed it, 357 times, until the adversarial-review skill landed in my kit on 13 August. The factory started two days later. Check-ins started life as a skill, so there is no typed version to show.

Sources
~/scratch/prompt-mining (local, aggregates only), harlan-agent-kit, and EVIDENCE.md E33.`,
})
</script>

<template>
  <DeckHeading size="md">
    Tell it. Skill it. Automate it.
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
      <div class="cell auto" :data-on="click >= 2 || undefined">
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
  grid-template-columns: 220px repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-7) var(--deck-s-6);
  align-items: start;
}

.column {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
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
