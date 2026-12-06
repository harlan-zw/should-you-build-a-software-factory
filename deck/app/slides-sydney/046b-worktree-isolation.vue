<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Parallel agent worktrees stay cheap when packages hardlink from one shared pnpm store
 * while .env, local state, and .nuxt stay private per checkout.
 * Numbers from measured Vue + TypeScript 4-checkout sample (worktree-storage-2026-09-08.json):
 * - 4 independent copies: 155 MiB -> inode-deduplicated hardlinks: 39 MiB (-75%)
 * - First install: 0.56s -> cached median: 0.04s (14x faster)
 */
const worktrees = ['wt-1', 'wt-2', 'wt-3', 'wt-4']

const tools = [
  { name: 'worktrunk', icon: 'i-lucide-git-fork', role: 'worktrees' },
  { name: 'portless', icon: 'i-lucide-globe', role: 'preview URLs' },
  { name: 'dev-browser', icon: 'i-lucide-monitor', role: 'persistent pages' },
  { name: 'pnpm', icon: 'i-simple-icons-pnpm', role: 'shared store' },
]

defineSlide({
  title: 'Cheap worktree isolation',
  chapter: 'Takeaways',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Cheap worktree isolation
  </DeckHeading>

  <div class="layout">
    <!-- Left: shared pnpm store -> 4 isolated worktrees -->
    <section class="panel deck-panel deck-rise" aria-label="Shared pnpm store hardlinks packages into 4 isolated git worktrees, each keeping its own private .env and .nuxt build">
      <div class="store-node">
        <UIcon name="i-simple-icons-pnpm" class="store-ico" aria-hidden="true" />
        <strong class="store-name">Shared pnpm store</strong>
        <span class="store-tag">hardlinks</span>
      </div>

      <svg class="fan" viewBox="0 0 640 72" width="640" height="72" aria-hidden="true">
        <path d="M 320 0 C 320 36, 76 32, 76 68" class="fan-wire" />
        <path d="M 320 0 C 320 36, 238 32, 238 68" class="fan-wire" />
        <path d="M 320 0 C 320 36, 402 32, 402 68" class="fan-wire" />
        <path d="M 320 0 C 320 36, 564 32, 564 68" class="fan-wire" />
      </svg>

      <ul class="wts">
        <li v-for="wt in worktrees" :key="wt" class="wt">
          <strong class="wt-id">{{ wt }}</strong>
          <span class="wt-item link">node_modules</span>
          <span class="wt-item priv">.env · .nuxt</span>
        </li>
      </ul>
    </section>

    <!-- Right: measured disk + install bars -->
    <section class="panel metrics deck-panel deck-rise" :style="{ '--i': 0.25 }" aria-label="Measured 4-checkout Vue and TypeScript sample: 155 MiB copied vs 39 MiB hardlinked (-75%), and 0.56s first install vs 0.04s cached median (14x faster)">
      <div class="metric">
        <header class="m-head">
          <span class="m-label">4 checkouts · disk</span>
          <strong class="m-win">−75%</strong>
        </header>
        <div class="bar-row">
          <span class="bar-key">copies</span>
          <div class="track">
            <span class="fill muted" style="width: 100%" />
          </div>
          <span class="bar-val">155 MiB</span>
        </div>
        <div class="bar-row">
          <span class="bar-key">hardlinks</span>
          <div class="track">
            <span class="fill hot" style="width: 25%" />
          </div>
          <span class="bar-val hot">39 MiB</span>
        </div>
      </div>

      <div class="metric">
        <header class="m-head">
          <span class="m-label">Install · median</span>
          <strong class="m-win">14×</strong>
        </header>
        <div class="bar-row">
          <span class="bar-key">first</span>
          <div class="track">
            <span class="fill muted" style="width: 100%" />
          </div>
          <span class="bar-val">0.56 s</span>
        </div>
        <div class="bar-row">
          <span class="bar-key">cached</span>
          <div class="track">
            <span class="fill hot" style="width: 8%" />
          </div>
          <span class="bar-val hot">0.04 s</span>
        </div>
      </div>
    </section>
  </div>

  <ul class="tool-strip deck-rise" :style="{ '--i': 0.45 }" aria-label="Parallel worktree tool stack">
    <li v-for="tool in tools" :key="tool.name" class="tool-chip deck-panel">
      <UIcon :name="tool.icon" class="tool-ico" aria-hidden="true" />
      <strong class="tool-name">{{ tool.name }}</strong>
      <span class="tool-role">{{ tool.role }}</span>
    </li>
  </ul>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-6);
}

.panel {
  display: grid;
  align-content: center;
  padding: var(--deck-s-6);
  min-height: 410px;
}

.store-node {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 16px 24px;
  border: 1.5px solid color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border));
  border-radius: 14px;
  background: color-mix(in oklab, var(--deck-factory) 12%, var(--ui-bg));
}

.store-ico {
  width: 28px;
  height: 28px;
  color: var(--deck-factory);
}

.store-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 30px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
}

.store-tag {
  padding: 4px 10px;
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 600;
}

.fan {
  display: block;
  width: 100%;
  height: 72px;
}

.fan-wire {
  fill: none;
  stroke: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border-accented));
  stroke-width: 2;
}

.wts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.wt {
  display: grid;
  gap: 8px;
  padding: 16px 12px;
  border: 1.5px solid var(--ui-border-accented);
  border-radius: 12px;
  background: var(--ui-bg);
  text-align: center;
  font-family: var(--font-mono);
}

.wt-id {
  color: var(--ui-text-highlighted);
  font-size: 19px;
  font-weight: 700;
}

.wt-item {
  padding: 4px 6px;
  border-radius: 6px;
  font-size: 13px;
  white-space: nowrap;
}

.wt-item.link {
  background: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  color: var(--deck-factory);
}

.wt-item.priv {
  border: 1px dashed var(--ui-border-accented);
  color: var(--ui-text-toned);
}

/* Right metrics */
.metrics {
  gap: var(--deck-s-7);
}

.metric {
  display: grid;
  gap: 14px;
}

.m-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.m-label {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.m-win {
  color: var(--deck-pass);
  font-family: var(--font-display);
  font-size: 38px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  line-height: 1;
}

.bar-row {
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr) 96px;
  align-items: center;
  gap: 14px;
  font-family: var(--font-mono);
  font-size: 17px;
}

.bar-key {
  color: var(--ui-text-toned);
}

.track {
  height: 22px;
  border-radius: 6px;
  background: var(--ui-bg);
  overflow: hidden;
}

.fill {
  display: block;
  height: 100%;
  border-radius: 6px;
}

.fill.muted {
  background: var(--ui-border-accented);
}

.fill.hot {
  background: var(--deck-factory);
}

.bar-val {
  color: var(--ui-text-toned);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.bar-val.hot {
  color: var(--ui-text-highlighted);
  font-weight: 700;
}

/* Bottom tool strip */
.tool-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-4);
  width: 100%;
  margin-top: var(--deck-s-5);
}

.tool-chip {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 22px;
}

.tool-ico {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--deck-factory);
}

.tool-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 700;
  white-space: nowrap;
}

.tool-role {
  margin-left: auto;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
  white-space: nowrap;
}
</style>
