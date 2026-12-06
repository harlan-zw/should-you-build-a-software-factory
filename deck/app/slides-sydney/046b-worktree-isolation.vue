<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Parallel agent worktrees stay cheap when packages hardlink from one shared pnpm store
 * while .env, local state, and .nuxt stay private per checkout.
 * Ratios from measured Vue + TypeScript 4-checkout sample (worktree-storage-2026-09-08.json):
 * -75% disk via inode-deduplicated hardlinks, 14x faster median cached install.
 */
const worktrees = ['wt-1', 'wt-2', 'wt-3', 'wt-4']

const tools = [
  { name: 'worktrunk', role: 'worktrees' },
  { name: 'portless', role: 'preview URLs' },
  { name: 'dev-browser', role: 'persistent pages' },
  { name: 'pnpm', role: 'shared store' },
]

defineSlide({
  title: 'Cheap worktree isolation',
  chapter: 'Lessons',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="neutral" mono size="meta">
    local parallel sessions
  </DeckChip>

  <DeckHeading size="md">
    Cheap worktree isolation
  </DeckHeading>

  <div class="layout">
    <!-- Left: shared pnpm store -> 4 isolated worktrees -->
    <section class="topo deck-rise" aria-label="Shared pnpm store hardlinks node_modules into 4 isolated git worktrees, each keeping its own private .env and .nuxt build">
      <div class="store-row">
        <DeckChip owner="factory" mono size="small">
          Shared pnpm store · ro hardlinks
        </DeckChip>
      </div>

      <svg class="fan" viewBox="0 0 640 72" width="640" height="72" aria-hidden="true">
        <path d="M 320 0 V 32 M 80 32 H 560 M 80 32 V 72 M 240 32 V 72 M 400 32 V 72 M 560 32 V 72" class="fan-wire" />
        <rect x="316" y="28" width="8" height="8" class="fan-node" />
      </svg>

      <ul class="wts">
        <li v-for="wt in worktrees" :key="wt" class="wt">
          <strong class="wt-id">{{ wt }}</strong>
          <code class="wt-link">node_modules</code>
          <code class="wt-priv">.env · .nuxt</code>
        </li>
      </ul>
    </section>

    <!-- Right: measured disk + install cell bars -->
    <section class="metrics deck-rise" :style="{ '--i': 0.2 }" aria-label="Measured 4-checkout sample: 75 percent less disk with hardlinks vs copies, and 14x faster cached installs">
      <div class="metric">
        <DeckStat value="−75%" label="4 worktrees · disk" size="md" owner="factory" />
        <div class="bars">
          <div class="bar-row">
            <code class="bar-key">copies</code>
            <DeckCellBar :value="16" :max="16" :cells="16" owner="neutral" label="Independent copies baseline" />
          </div>
          <div class="bar-row">
            <code class="bar-key hot">hardlinks</code>
            <DeckCellBar :value="4" :max="16" :cells="16" owner="factory" label="Hardlinked store uses 25% of disk" />
          </div>
        </div>
      </div>

      <div class="metric divided">
        <DeckStat value="14×" label="Install · median" size="md" owner="factory" />
        <div class="bars">
          <div class="bar-row">
            <code class="bar-key">first</code>
            <DeckCellBar :value="16" :max="16" :cells="16" owner="neutral" label="First cold install baseline" />
          </div>
          <div class="bar-row">
            <code class="bar-key hot">cached</code>
            <DeckCellBar :value="1" :max="16" :cells="16" owner="factory" label="Cached hardlink install is 14x faster" />
          </div>
        </div>
      </div>
    </section>
  </div>

  <ul class="tool-strip deck-rise" :style="{ '--i': 0.36 }" aria-label="Parallel worktree tool stack">
    <li v-for="tool in tools" :key="tool.name" class="tool-item">
      <strong class="tool-name">{{ tool.name }}</strong>
      <span class="tool-role">{{ tool.role }}</span>
    </li>
  </ul>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1.12fr 1fr;
  width: 100%;
  margin-top: var(--deck-s-6);
  padding: var(--deck-s-6) 0;
  border-top: 1px solid var(--ui-border-accented);
  border-bottom: 1px solid var(--ui-border);
}

.topo {
  display: grid;
  align-content: center;
  padding-right: var(--deck-s-7);
  border-right: 1px solid var(--ui-border);
}

.store-row {
  display: flex;
  justify-content: center;
}

.fan {
  display: block;
  width: 100%;
  height: 72px;
}

.fan-wire {
  fill: none;
  stroke: var(--ui-border-accented);
  stroke-width: 1.5;
}

.fan-node {
  fill: var(--deck-factory);
}

.wts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-4);
}

.wt {
  display: grid;
  gap: var(--deck-s-2);
  padding-top: var(--deck-s-4);
  border-top: 2px solid var(--deck-factory);
  text-align: center;
}

.wt-id {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 700;
}

.wt-link {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}

.wt-priv {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}

/* Right metrics */
.metrics {
  display: grid;
  gap: var(--deck-s-6);
  padding-left: var(--deck-s-7);
}

.metric {
  display: grid;
  gap: var(--deck-s-4);
}

.metric.divided {
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

.bars {
  display: grid;
  gap: var(--deck-s-3);
}

.bar-row {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-4);
  --cell-h: 22px;
  --cell-gap: 5px;
}

.bar-key {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}

.bar-key.hot {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

/* Bottom hairline tool strip */
.tool-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  width: 100%;
  margin-top: var(--deck-s-5);
}

.tool-item {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-3);
  padding: 0 var(--deck-s-5);
  border-left: 1px solid var(--ui-border);
}

.tool-item:first-child {
  padding-left: 0;
  border-left: 0;
}

.tool-item:last-child {
  padding-right: 0;
}

.tool-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 700;
  white-space: nowrap;
}

.tool-role {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}
</style>
