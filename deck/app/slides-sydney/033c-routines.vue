<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Routines are my own Skills on a schedule. Each repository says which in `.github/routines.yml`
 * (read from the default branch only; it cannot name a command, a model or new authority).
 * `mode: propose` opens one issue and pull request per finding, which then runs the usual loop.
 * Excerpt from harlan-zw/nuxtseo.com; schedules from its and harlan-agent-kit's routines.yml.
 */
const spec = `routines:
  - name: daily-checkin
    on:
      schedule:
        - cron: '40 8 * * *'
    mode: propose
  - name: seo-review
    on:
      schedule:
        - cron: '0 9 * * 2'
    mode: propose`

/** Each Routine runs the Skill of the same name from my agent kit. agent-retro reviews the factory itself. */
const skills = [
  { name: 'daily-checkin', when: 'Every morning' },
  { name: 'seo-review', when: 'Tuesdays' },
  { name: 'vitals-review', when: 'Wednesdays' },
  { name: 'dependency-updates', when: 'Weekly' },
  { name: 'ci-review', when: 'Weekly' },
  { name: 'd1-query-review', when: 'Mondays' },
  { name: 'agent-retro', when: 'Mondays', self: true },
]

defineSlide({
  title: 'My skills, on a schedule',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    My skills, on a schedule
  </DeckHeading>
  <div class="routines">
    <DeckSnippet :code="spec" lang="yaml" path="nuxtseo.com/.github/routines.yml" :focus="[6, 11]" class="deck-rise" />
    <ul class="skills deck-rise" :style="{ '--i': 1 }" aria-label="Skills that run as Routines, and when">
      <li v-for="skill in skills" :key="skill.name" class="skill" :data-self="skill.self || undefined">
        <code>/{{ skill.name }}</code>
        <span class="when">{{ skill.when }}</span>
        <span v-if="skill.self" class="self">
          <UIcon name="i-lucide-refresh-cw" aria-hidden="true" />
          Improves the others
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.routines {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-8);
  margin-top: var(--deck-s-5);
}

.skills {
  display: grid;
  gap: var(--deck-s-4);
}

/* One of my Skills per row, and when the factory runs it. */
.skill {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: var(--deck-s-5);
  padding-bottom: var(--deck-s-3);
  border-bottom: 1px solid var(--ui-border);
}

.skill code {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 30px;
}

.when {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-body);
}

/* The Routine that reviews the factory and its Skills. */
.skill[data-self] code {
  color: var(--deck-factory);
}

.self {
  display: inline-flex;
  grid-column: 1 / -1;
  align-items: center;
  gap: var(--deck-s-2);
  margin-top: var(--deck-s-1);
  color: var(--deck-factory);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 620;
}
</style>
