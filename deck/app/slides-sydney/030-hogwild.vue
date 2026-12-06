<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Core `pulld` architecture: separates GitHub writes & verification (GitHub Actions — events + scheduled cron)
 * from local AI compute (Home server daemon) over a Cloudflare Durable Object relay (`pulld-relay`).
 * Zero inbound ports; zero GITHUB_TOKEN on the home server.
 */
const actionEvents = [
  { label: 'Issues & PRs', icon: 'i-simple-icons-github' },
  { label: 'Comments', icon: 'i-lucide-message-square' },
  { label: 'CI checks', icon: 'i-simple-icons-githubactions' },
]

const scheduled = [
  { label: 'Sentry errors', icon: 'i-simple-icons-sentry' },
  { label: 'Site health', icon: 'i-lucide-chart-line' },
  { label: 'Dependencies', icon: 'i-simple-icons-renovate' },
]

const outputs = [
  { label: 'Merge-ready PRs', icon: 'i-lucide-git-pull-request' },
  { label: 'Review findings', icon: 'i-lucide-scan-search' },
  { label: 'Triaged issues', icon: 'i-lucide-circle-dot' },
]

const loopSteps = [
  { label: 'CI', icon: 'i-lucide-circle-x' },
  { label: 'Review', icon: 'i-lucide-scan-search' },
  { label: 'Fix', icon: 'i-lucide-wrench' },
]

const drivers: { name: string, logo?: string, icon?: string }[] = [
  { name: 'Claude', logo: 'claude.svg' },
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'AGY', icon: 'i-logos-google-gemini-icon' },
  { name: 'OpenCode', icon: 'i-simple-icons-opencode' },
]

const poolSlots = [
  { id: 'worker-1', task: 'unhead#1172', step: 'Review', tool: 'claude.svg', active: true },
  { id: 'worker-2', task: 'nuxt-seo#726', step: 'Fix CI', tool: 'codex.svg', active: true },
  { id: 'worker-3', task: 'gscdump#1548', step: 'Triage', tool: 'claude.svg', active: true },
  { id: 'worker-4', task: 'idle', step: '', active: false },
]

/** GitHub Actions event wires (top 3 cards) converging through pulld-relay into Home server. */
const eventPaths = [
  'M 0 53 C 42 53, 42 264, 82 264 L 179 264',
  'M 0 119 C 42 119, 42 264, 82 264 L 179 264',
  'M 0 185 C 42 185, 42 264, 82 264 L 179 264',
]

/** Scheduled cron workflow wires (bottom 3 cards) converging through pulld-relay into Home server. */
const cronPaths = [
  'M 0 381 C 42 381, 42 286, 82 286 L 179 286',
  'M 0 447 C 42 447, 42 286, 82 286 L 179 286',
  'M 0 513 C 42 513, 42 286, 82 286 L 179 286',
]

/** Typed safe output proposals returning from Home server to GitHub. */
const outPaths = [
  'M 0 291 C 42 291, 40 118, 82 118',
  'M 0 291 L 82 291',
  'M 0 291 C 42 291, 40 464, 82 464',
]

defineSlide({
  title: 'Findings in, merge-ready PRs out',
  layout: 'center',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <div class="arch deck-rise" aria-label="harlan-zw/pulld architecture: GitHub Actions events and scheduled cron workflows mint an OIDC JWT and stream jobs through the Cloudflare Durable Object pulld-relay over outbound WebSockets to the Home server bwrap worker pool running Claude, Codex, AGY, and OpenCode with local AI logins only. Typed safe outputs (propose_patch, post_review, create_issue) return to GitHub Actions to publish.">
    <section class="col left">
      <div class="group">
        <p class="col-label input-label">
          <UIcon name="i-simple-icons-githubactions" class="lbl-ico" aria-hidden="true" />
          GitHub Actions
        </p>
        <ul class="group-list">
          <li v-for="(item, index) in actionEvents" :key="item.label" class="node deck-panel deck-rise" :style="{ '--i': index * 0.12 }">
            <UIcon :name="item.icon" class="node-ico" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </div>

      <div class="group">
        <p class="col-label cron-label">
          <UIcon name="i-lucide-clock" class="lbl-ico" aria-hidden="true" />
          on: schedule
        </p>
        <ul class="group-list">
          <li v-for="(item, index) in scheduled" :key="item.label" class="node cron-node deck-panel deck-rise" :style="{ '--i': 0.35 + index * 0.12 }">
            <UIcon :name="item.icon" class="node-ico" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <div class="in-bus-wrap" aria-hidden="true">
      <svg class="bus in-bus" viewBox="0 0 185 550" width="185" height="550">
        <path v-for="(d, i) in eventPaths" :key="`ev-base-${i}`" :d="d" class="wire" />
        <path v-for="(d, i) in eventPaths" :key="`ev-pulse-${i}`" :d="d" class="pulse" :style="{ animationDelay: `${i * 0.6}s` }" />
        <path v-for="(d, i) in cronPaths" :key="`cr-base-${i}`" :d="d" class="wire cron-wire" />
        <polygon points="173,257 185,264 173,271" class="arrow-head" />
        <polygon points="173,279 185,286 173,293" class="arrow-head cron-arrow" />
      </svg>
      <div class="proxy-pill">
        <UIcon name="i-simple-icons-cloudflare" class="cf-ico" />
        <span>pulld-relay<br><small>OIDC · outbound WS</small></span>
      </div>
    </div>

    <section class="hub deck-panel deck-rise" data-owner="factory" :style="{ '--i': 0.7 }">
      <a href="https://github.com/harlan-zw/pulld" target="_blank" rel="noopener noreferrer" class="repo-badge">
        <UIcon name="i-simple-icons-github" class="repo-ico" aria-hidden="true" />
        <span>harlan-zw/pulld</span>
      </a>

      <header class="hub-head">
        <div class="server-id">
          <img src="/sources/hogwild-hardware/minisforum-ms02-ultra-cutout.png" alt="Home server" class="hw-img">
          <strong class="hub-name">Home server</strong>
        </div>

        <ul class="tools" aria-label="Agent drivers">
          <li v-for="driver in drivers" :key="driver.name" class="tool" :title="driver.name">
            <img v-if="driver.logo" :src="`/sources/sydney/${driver.logo}`" :alt="driver.name" width="24" height="24">
            <UIcon v-else-if="driver.icon" :name="driver.icon" class="tool-ico" aria-hidden="true" />
          </li>
        </ul>
      </header>

      <div class="pool" aria-label="Worker pool running isolated git worktrees inside a bwrap container">
        <div class="pool-head">
          <span class="pool-title">Worker pool</span>
          <span class="pool-sub"><code>git worktree</code></span>
        </div>

        <div class="bwrap-box">
          <span class="bwrap-pill">bwrap</span>
          <ul class="slots">
            <li v-for="slot in poolSlots" :key="slot.id" class="slot" :data-active="slot.active || undefined">
              <template v-if="slot.active">
                <img v-if="slot.tool" :src="`/sources/sydney/${slot.tool}`" alt="" width="22" height="22" class="slot-tool">
                <span class="slot-task">{{ slot.task }}</span>
                <span class="slot-step">{{ slot.step }}</span>
              </template>
              <span v-else class="slot-idle">idle</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="pipeline" aria-label="Triage into the CI, Review, Fix PR loop, then Ship and verify">
        <span class="step">
          <UIcon name="i-lucide-list-filter" class="step-ico" aria-hidden="true" />
          <span>Triage</span>
        </span>
        <span class="step-sep" aria-hidden="true">→</span>
        <div class="pr-loop">
          <div class="loop-row">
            <template v-for="(step, index) in loopSteps" :key="step.label">
              <span v-if="index" class="step-sep" aria-hidden="true">→</span>
              <span class="step">
                <UIcon :name="step.icon" class="step-ico" aria-hidden="true" />
                <span>{{ step.label }}</span>
              </span>
            </template>
          </div>
          <svg class="loop-back" viewBox="0 0 320 18" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 294 2 L 294 11 Q 294 15 286 15 L 26 15 Q 18 15 18 11 L 18 4" class="loop-path" />
            <polygon points="13,7 18,1 23,7" class="loop-tip" />
          </svg>
        </div>
        <span class="step-sep" aria-hidden="true">→</span>
        <span class="step">
          <UIcon name="i-lucide-rocket" class="step-ico" aria-hidden="true" />
          <span>Ship &amp; verify</span>
        </span>
      </div>
    </section>

    <svg class="bus out-bus" viewBox="0 0 88 550" width="88" height="550" aria-hidden="true">
      <path v-for="(d, i) in outPaths" :key="`out-base-${i}`" :d="d" class="wire out" />
      <path v-for="(d, i) in outPaths" :key="`out-pulse-${i}`" :d="d" class="pulse out" :style="{ animationDelay: `${0.5 + i * 0.45}s` }" />
      <polygon points="76,111 88,118 76,125" class="arrow-head out-arrow" />
      <polygon points="76,284 88,291 76,298" class="arrow-head out-arrow" />
      <polygon points="76,457 88,464 76,471" class="arrow-head out-arrow" />
    </svg>

    <section class="col right">
      <p class="col-label truth-label">
        <UIcon name="i-simple-icons-github" class="lbl-ico" aria-hidden="true" />
        GitHub
      </p>
      <ul class="group-list spread">
        <li v-for="(output, index) in outputs" :key="output.label" class="node right-node deck-panel deck-rise" data-owner="factory" :style="{ '--i': 1.1 + index * 0.2 }">
          <UIcon :name="output.icon" class="node-ico factory-ico" aria-hidden="true" />
          <span>{{ output.label }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.arch {
  display: grid;
  grid-template-columns: 270px 185px minmax(0, 1fr) 88px 280px;
  align-items: center;
  width: 100%;
  height: 580px;
  text-align: left;
}

.col {
  display: grid;
  height: 550px;
}

.col.left {
  align-content: space-between;
  gap: 10px;
}

.col.right {
  grid-template-rows: auto minmax(0, 1fr);
  gap: var(--deck-s-3);
}

.group {
  display: grid;
  gap: 6px;
}

.input-label,
.truth-label {
  color: var(--ui-text-highlighted);
}

.cron-label {
  color: var(--ui-text-dimmed);
  text-transform: none;
}

.col-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}

.lbl-ico {
  width: 16px;
  height: 16px;
}

.group-list {
  display: grid;
  gap: 8px;
}

.group-list.spread {
  align-content: space-around;
  height: 100%;
}

.node {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 58px;
  padding: 0 16px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 620;
  white-space: nowrap;
}

.right-node {
  height: 74px;
  font-size: 23px;
}

.cron-node {
  border-style: dashed;
  border-color: var(--ui-border-accented);
}

.node-ico {
  flex: none;
  width: 22px;
  height: 22px;
  color: var(--ui-text-toned);
}

.factory-ico {
  color: var(--deck-factory);
}

.in-bus-wrap {
  position: relative;
  width: 185px;
  height: 550px;
}

.bus {
  display: block;
  overflow: visible;
}

.wire {
  fill: none;
  stroke: var(--ui-border-accented);
  stroke-width: 2;
}

.wire.cron-wire {
  stroke: color-mix(in oklab, var(--ui-text-dimmed) 75%, transparent);
  stroke-dasharray: 6 6;
}

.wire.out {
  stroke: color-mix(in oklab, var(--deck-factory) 42%, var(--ui-border-accented));
}

.arrow-head {
  fill: var(--ui-border-accented);
}

.arrow-head.cron-arrow {
  fill: color-mix(in oklab, var(--ui-text-dimmed) 85%, transparent);
}

.arrow-head.out-arrow {
  fill: var(--deck-factory);
}

.pulse {
  fill: none;
  stroke: var(--deck-factory);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 28 280;
  stroke-dashoffset: 308;
  animation: flow 2.4s linear infinite;
}

@keyframes flow {
  to { stroke-dashoffset: 0; }
}

.proxy-pill {
  position: absolute;
  top: 275px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 13px;
  border: 1px solid color-mix(in oklab, #f38020 55%, var(--ui-border));
  border-radius: 10px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  transform: translate(-50%, -50%);
}

.proxy-pill small {
  color: var(--ui-text-toned);
  font-size: 11.5px;
  font-weight: 400;
}

.cf-ico {
  flex: none;
  width: 22px;
  height: 22px;
  color: #f38020;
}

.hub {
  position: relative;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 18px;
  height: 550px;
  padding: 36px 28px 20px;
  border-width: 2px;
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border-accented));
}

.repo-badge {
  position: absolute;
  top: 0;
  left: 28px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 18px;
  border: 1.5px solid color-mix(in oklab, var(--deck-factory) 65%, var(--ui-border-accented));
  border-radius: 999px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.1;
  text-decoration: none;
  transform: translateY(-50%);
}

.repo-ico {
  width: 21px;
  height: 21px;
  color: var(--deck-factory);
}

.hub-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--ui-border);
}

.server-id {
  display: flex;
  align-items: center;
  gap: 16px;
}

.hw-img {
  flex: none;
  width: 64px;
  height: 78px;
  object-fit: contain;
}

.hub-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 40px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.tools {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tool {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  background: var(--ui-bg);
}

.tool img,
.tool-ico {
  width: 24px;
  height: 24px;
  object-fit: contain;
  color: var(--deck-factory);
}

.pool {
  display: grid;
  align-content: center;
  gap: 12px;
}

.pool-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.pool-title {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 650;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.pool-sub {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 16px;
}

.pool-sub code {
  color: var(--deck-factory);
}

.bwrap-box {
  position: relative;
  padding: 20px 14px 14px;
  border: 1.5px dashed color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border-accented));
  border-radius: 14px;
  background: color-mix(in oklab, var(--deck-factory) 5%, transparent);
}

.bwrap-pill {
  position: absolute;
  top: 0;
  left: 16px;
  padding: 2px 10px;
  border: 1px solid color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border-accented));
  border-radius: 999px;
  background: var(--ui-bg-elevated);
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 650;
  transform: translateY(-50%);
}

.slots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.slot {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 58px;
  padding: 0 16px;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  background: var(--ui-bg);
  font-family: var(--font-mono);
  font-size: 17px;
}

.slot[data-active] {
  border-color: color-mix(in oklab, var(--deck-factory) 45%, var(--ui-border-accented));
  background: color-mix(in oklab, var(--deck-factory) 7%, var(--ui-bg));
}

.slot-tool {
  flex: none;
  width: 22px;
  height: 22px;
  object-fit: contain;
}

.slot-task {
  overflow: hidden;
  color: var(--ui-text-highlighted);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.slot-step {
  margin-left: auto;
  color: var(--ui-text-toned);
  font-size: 15px;
  white-space: nowrap;
}

.slot-idle {
  color: var(--ui-text-dimmed);
}

.pipeline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--ui-border);
}

.pr-loop {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 8px 14px 4px;
  border: 1.5px dashed color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border-accented));
  border-radius: 14px;
  background: color-mix(in oklab, var(--deck-factory) 7%, transparent);
}

.loop-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.loop-back {
  width: 100%;
  height: 15px;
  margin-top: 3px;
  overflow: visible;
}

.loop-path {
  fill: none;
  stroke: var(--deck-factory);
  stroke-width: 1.75;
  stroke-linecap: round;
}

.loop-tip {
  fill: var(--deck-factory);
}

.step {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: var(--wght-title);
  white-space: nowrap;
}

.step-ico {
  width: 22px;
  height: 22px;
  color: var(--deck-factory);
}

.step-sep {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 17px;
}

@media (prefers-reduced-motion: reduce) {
  .pulse {
    animation: none;
    stroke-dasharray: none;
    stroke-dashoffset: 0;
    opacity: 0.55;
  }
}
</style>
