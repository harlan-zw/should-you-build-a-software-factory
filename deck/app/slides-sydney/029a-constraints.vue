<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Where my bespoke factory diverges from an off-the-shelf PR reviewer like CodeRabbit.
 */
const rows = [
  {
    area: 'PRs',
    theirs: 'Comments and suggests',
    mine: 'Keeps PRs merge-ready',
    owner: 'factory' as const,
  },
  {
    area: 'Issues',
    theirs: 'PRs only',
    mine: 'Triages and fixes issues',
    owner: 'factory' as const,
  },
  {
    area: 'Between PRs',
    theirs: 'Waits for a PR',
    mine: 'Runs my skills on a schedule',
    owner: 'factory' as const,
  },
  {
    area: 'Models & cost',
    theirs: 'Cloud SaaS, per seat',
    mine: 'Local, any model per job',
    owner: 'human' as const,
  },
]

defineSlide({
  title: 'Built around my workflow',
  chapter: 'How',
})
</script>

<template>
  <DeckHeading size="md">
    Built around my workflow
  </DeckHeading>
  <div class="compare deck-rise">
    <div class="head-row">
      <span />
      <span class="col-head theirs">
        <span class="mini-rabbit" aria-hidden="true">
          <UIcon name="i-simple-icons-coderabbit" class="mini-ico" />
        </span>
        CodeRabbit
      </span>
      <span class="col-head mine">
        <img src="/sources/sydney/harlan-github-agent.png" alt="" width="34" height="34" class="mini-agent">
        Harlan Agent
      </span>
    </div>
    <ul class="rows">
      <li v-for="(row, index) in rows" :key="row.area" class="row deck-panel deck-rise" :data-owner="row.owner" :style="{ '--i': index * 0.4 }">
        <span class="area">{{ row.area }}</span>
        <span class="theirs-val">{{ row.theirs }}</span>
        <strong class="mine-title">
          <DeckOwnerMark :owner="row.owner" :size="20" />
          {{ row.mine }}
        </strong>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.compare {
  display: grid;
  gap: var(--deck-s-3);
  margin-top: var(--deck-s-5);
}

.head-row,
.row {
  display: grid;
  grid-template-columns: 220px 1fr 1.45fr;
  align-items: center;
  gap: var(--deck-s-6);
  padding-inline: var(--deck-s-6);
}

.head-row {
  padding-bottom: var(--deck-s-2);
}

.col-head {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
}

.col-head.theirs {
  color: var(--ui-text-toned);
}

.col-head.mine {
  color: var(--ui-text-highlighted);
}

.mini-rabbit {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #ff570a;
  color: #fff;
}

.mini-ico {
  width: 22px;
  height: 22px;
}

.mini-agent {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 2px var(--deck-factory);
}

.rows {
  display: grid;
  gap: var(--deck-s-4);
}

.row {
  padding-block: var(--deck-s-6);
}

.row[data-owner='human'] {
  border-color: color-mix(in oklab, var(--deck-human) 42%, var(--ui-border));
}

.area {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.theirs-val {
  color: var(--ui-text-dimmed);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: 500;
  line-height: 1.2;
}

.mine-title {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1.15;
}
</style>
