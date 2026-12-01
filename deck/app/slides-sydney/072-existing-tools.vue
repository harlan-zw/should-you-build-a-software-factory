<script setup lang="ts">
import { defineSlide } from '#imports'

/** Each job my factory does, beside the Claude Code feature that now covers it. */
const jobs = [
  { job: 'Review each PR', tool: '/ship', how: 'Reviews it with /code-review' },
  { job: 'Fix failing checks', tool: '/ship', how: 'Watches the PR, fixes or re-runs them' },
  { job: 'Resolve merge conflicts', tool: '/ship', how: 'Merges the base branch in' },
  { job: 'Answer review comments', tool: '/ship', how: 'Works through them while it watches' },
  { job: 'Daily checks, CI review, dependency updates', tool: '/schedule', how: 'Scheduled tasks in the cloud' },
]

defineSlide({
  title: 'Start with what your tools already ship',
  chapter: 'Your call',
  notes: `15:30 → 16:10

Read the left column as the factory's jobs. Point across to the right.

Say
Before you build any of this, check what your tools already do. Claude Code now ships a ship command. It opens the PR, reviews it, then watches it: failing checks, merge conflicts, review comments. You still merge. Scheduled tasks cover the recurring checks. If that covers your work, you may not need a factory. So why did I build my own? Because my workflow isn't the average one.

If asked
/ship reviews with /code-review, then starts a watch. /steward starts the watch on a PR that is already open. Cloud scheduled tasks run while your laptop is closed and can also fire on GitHub events. Desktop scheduled tasks and /loop run on your machine.

Sources
https://code.claude.com/docs/en/ship-command
https://code.claude.com/docs/en/scheduled-tasks
https://code.claude.com/docs/en/routines`,
})
</script>

<template>
  <DeckHeading size="md">
    Start with what your tools already ship
  </DeckHeading>
  <figure class="m-0 grid gap-[var(--deck-s-4)]">
    <div class="row head deck-eyebrow deck-rise">
      <span>What my factory does</span>
      <span />
      <span>Claude Code, today</span>
    </div>
    <ul class="rows">
      <li v-for="(item, index) in jobs" :key="item.job" class="row deck-rise" :style="{ '--i': index + 1 }">
        <span class="job">
          <DeckOwnerMark owner="factory" :size="28" />
          {{ item.job }}
        </span>
        <DeckFlowLink class="deck-fade" :style="{ '--i': index + 1 }" />
        <span class="tool">
          <DeckChip class="tool-chip" owner="neutral" mono>{{ item.tool }}</DeckChip>
          <span>{{ item.how }}</span>
        </span>
      </li>
      <li class="row deck-rise" :style="{ '--i': 7 }" data-owner="human">
        <span class="job">
          <DeckOwnerMark owner="human" :size="28" />
          Merge decision
        </span>
        <span />
        <span class="tool">
          <DeckChip class="tool-chip" owner="human">Still yours</DeckChip>
        </span>
      </li>
    </ul>
    <figcaption class="deck-source deck-rise" :style="{ '--i': 8 }">
      Claude Code docs: /ship and /steward, scheduled tasks · read 24 Nov 2026
    </figcaption>
  </figure>
</template>

<style scoped>
.rows {
  border-top: 1px solid var(--ui-border);
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1.25fr);
  align-items: center;
  gap: var(--deck-s-4);
}

.rows .row {
  min-height: 92px;
  border-bottom: 1px solid var(--ui-border);
}

.job,
.tool {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  font-size: var(--deck-fs-body);
  line-height: 1.2;
}

.job {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.tool {
  color: var(--ui-text-toned);
}

.tool .tool-chip {
  font-size: var(--deck-fs-small);
}

.row[data-owner='human'] .job {
  color: var(--deck-human);
}
</style>
