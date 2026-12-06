<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Core `pulld` architecture: separates GitHub verification & writes (GitHub Actions: events + codemode automations)
 * from local CLI inference (Home server daemon on stripped snapshots) over a Cloudflare Durable Object relay (`pulld-relay`).
 * Zero inbound ports; zero GITHUB_TOKEN on the home server.
 */
const actionEvents = [
  { label: 'Issues & PRs', icon: 'i-simple-icons-github' },
  { label: 'Comments', icon: 'i-lucide-message-square' },
  { label: 'CI checks', icon: 'i-simple-icons-githubactions' },
]

const loopSteps = [
  { label: 'CI', icon: 'i-lucide-circle-x' },
  { label: 'Review', icon: 'i-lucide-scan-search' },
  { label: 'Repair', icon: 'i-lucide-wrench' },
]

const drivers: { name: string, logo?: string, icon?: string }[] = [
  { name: 'Claude', logo: 'claude.svg' },
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'Antigravity', icon: 'i-lucide-sparkles' },
  { name: 'OpenCode', icon: 'i-simple-icons-opencode' },
]

const poolSlots = [
  { id: 'worker-1', task: 'pulld#58', step: 'Review', tool: 'claude.svg', active: true },
  { id: 'worker-2', task: 'brundlefly#134', step: 'Triage', tool: 'codex.svg', active: true },
  { id: 'worker-3', task: 'idle', step: '', active: false },
]

/** GitHub Actions event wires (top 3 cards) converging through pulld-relay into Home server. */
const eventPaths = [
  'M 0 55 C 40 55, 40 264, 78 264 L 169 264',
  'M 0 121 C 40 121, 40 264, 78 264 L 169 264',
  'M 0 187 C 40 187, 40 264, 78 264 L 169 264',
]

/** Codemode automations wire (bottom card) converging through pulld-relay into Home server. */
const cronPaths = [
  'M 0 483 C 42 483, 42 286, 78 286 L 169 286',
]

/** Typed patches and safe output proposals returning from Home server to GitHub Actions. */
const outPaths = [
  'M 0 275 C 36 275, 36 164, 76 164',
  'M 0 275 C 36 275, 36 350, 76 350',
]

defineSlide({
  title: 'Findings in, merge-ready PRs out',
  layout: 'center',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <div class="arch deck-rise" aria-label="Architecture: GitHub Actions events and codemode automations (CI, Deps, Stale PRs, 0 tokens when green) mint an OIDC JWT and stream jobs through the Cloudflare Relay over outbound WebSockets to the Home server bwrap worker pool running Claude, Codex, Antigravity, and OpenCode on a stripped tarball snapshot with no .git or tokens. Proposals return to GitHub Actions to run bwrap verify and publish safe outputs under harlan-github-agent[bot].">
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
          Automations (codemode)
        </p>
        <div class="cron-card deck-panel deck-rise" :style="{ '--i': 0.4 }">
          <span class="cron-title">
            <UIcon name="i-lucide-code" class="node-ico" aria-hidden="true" />
            CI · Deps · Stale PRs
          </span>
          <span class="cron-sub">0 tokens when green</span>
        </div>
      </div>
    </section>

    <div class="in-bus-wrap" aria-hidden="true">
      <svg class="bus in-bus" viewBox="0 0 175 550" width="175" height="550">
        <path v-for="(d, i) in eventPaths" :key="`ev-base-${i}`" :d="d" class="wire" />
        <path v-for="(d, i) in eventPaths" :key="`ev-pulse-${i}`" :d="d" class="pulse" :style="{ animationDelay: `${i * 0.6}s` }" />
        <path v-for="(d, i) in cronPaths" :key="`cr-base-${i}`" :d="d" class="wire cron-wire" />
        <polygon points="163,257 175,264 163,271" class="arrow-head" />
        <polygon points="163,279 175,286 163,293" class="arrow-head cron-arrow" />
      </svg>
      <div class="proxy-pill">
        <UIcon name="i-simple-icons-cloudflare" class="cf-ico" />
        <span>CF Relay<br><small>OIDC · outbound WS</small></span>
      </div>
    </div>

    <section class="hub deck-panel deck-rise" data-owner="factory" :style="{ '--i': 0.7 }">
      <header class="hub-head">
        <div class="server-id">
          <img src="/sources/hogwild-hardware/minisforum-ms02-ultra-cutout.png" alt="Home server" class="hw-img">
          <strong class="hub-name">Home server</strong>
        </div>

        <ul class="tools" aria-label="Agent drivers: Claude, Codex, Antigravity, OpenCode">
          <li v-for="driver in drivers" :key="driver.name" class="tool" :title="driver.name">
            <img v-if="driver.logo" :src="`/sources/sydney/${driver.logo}`" :alt="driver.name" width="18" height="18">
            <UIcon v-else-if="driver.icon" :name="driver.icon" class="tool-ico" aria-hidden="true" />
            <span class="tool-name">{{ driver.name }}</span>
          </li>
        </ul>
      </header>

      <div class="pool" aria-label="Worker pool running local CLI inference on a stripped tarball snapshot inside bwrap, with no .git or tokens">
        <div class="pool-head">
          <span class="pool-title">Local CLI inference</span>
          <span class="pool-sub"><code>stripped snapshot</code></span>
        </div>

        <div class="bwrap-box">
          <span class="bwrap-pill">bwrap / no .git · no tokens</span>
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

      <div class="pipeline" aria-label="Triage into the CI, Review, Repair PR loop, then Ship">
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
          <span>Ship</span>
        </span>
      </div>
    </section>

    <svg class="bus out-bus" viewBox="0 0 82 550" width="82" height="550" aria-hidden="true">
      <path v-for="(d, i) in outPaths" :key="`out-base-${i}`" :d="d" class="wire out" />
      <path v-for="(d, i) in outPaths" :key="`out-pulse-${i}`" :d="d" class="pulse out" :style="{ animationDelay: `${0.5 + i * 0.45}s` }" />
      <polygon points="70,157 82,164 70,171" class="arrow-head out-arrow" />
      <polygon points="70,343 82,350 70,357" class="arrow-head out-arrow" />
    </svg>

    <section class="col right">
      <p class="col-label truth-label">
        <UIcon name="i-simple-icons-githubactions" class="lbl-ico" aria-hidden="true" />
        GitHub Actions
      </p>
      <div class="publish-stack">
        <div class="pub-card verify-card deck-panel deck-rise" data-owner="factory" :style="{ '--i': 1.1 }">
          <span class="pub-title">
            <UIcon name="i-lucide-shield-check" class="node-ico factory-ico" aria-hidden="true" />
            Verify (bwrap)
          </span>
          <span class="pub-meta">apply patch · test · build</span>
        </div>

        <span class="stack-arrow" aria-hidden="true">
          <UIcon name="i-lucide-arrow-down" />
        </span>

        <div class="pub-card safe-card deck-panel deck-rise" data-owner="factory" :style="{ '--i': 1.3 }">
          <span class="pub-title">
            <UIcon name="i-lucide-send" class="node-ico factory-ico" aria-hidden="true" />
            Safe outputs
          </span>
          <span class="pub-meta">comment · review · patch<br>opt-in auto-merge</span>
        </div>

        <p class="bot-chip deck-fade" :style="{ '--i': 1.5 }">
          <UIcon name="i-simple-icons-github" class="bot-ico" aria-hidden="true" />
          <code>harlan-github-agent[bot]</code>
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.arch {
  display: grid;
  grid-template-columns: 276px 175px minmax(0, 1fr) 82px 320px;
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

.cron-card {
  display: grid;
  align-content: center;
  gap: 10px;
  height: 134px;
  padding: 16px 18px;
  border-style: dashed;
  border-color: var(--ui-border-accented);
}

.cron-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 620;
  white-space: nowrap;
}

.cron-sub {
  padding-left: 32px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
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
  width: 175px;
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
  padding: 9px 12px;
  border: 1px solid color-mix(in oklab, #f38020 55%, var(--ui-border));
  border-radius: 10px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  transform: translate(-50%, -50%);
}

.proxy-pill small {
  color: var(--ui-text-toned);
  font-size: 11px;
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
  gap: 16px;
  height: 550px;
  padding: 22px 26px 18px;
  border-width: 2px;
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border-accented));
}

.hub-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ui-border);
}

.server-id {
  display: flex;
  align-items: center;
  gap: 14px;
}

.hw-img {
  flex: none;
  width: 58px;
  height: 70px;
  object-fit: contain;
}

.hub-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 34px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  white-space: nowrap;
}

.tools {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tool {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 10px;
  border: 1px solid var(--ui-border);
  border-radius: 8px;
  background: var(--ui-bg);
}

.tool img,
.tool-ico {
  flex: none;
  width: 18px;
  height: 18px;
  object-fit: contain;
  color: var(--deck-factory);
}

.tool-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
}

.pool {
  display: grid;
  align-content: center;
  gap: 10px;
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
  font-size: 15px;
  font-weight: 650;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.pool-sub {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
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
  font-size: 13.5px;
  font-weight: 650;
  transform: translateY(-50%);
}

.slots {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}

.slot {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 50px;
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
  padding-top: 12px;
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

.publish-stack {
  display: grid;
  align-content: center;
  gap: 14px;
  height: 100%;
}

.pub-card {
  display: grid;
  gap: 8px;
  padding: 18px 20px;
}

.verify-card {
  border-style: dashed;
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border-accented));
  background: color-mix(in oklab, var(--deck-factory) 6%, var(--ui-bg-elevated));
}

.safe-card {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border-accented));
}

.pub-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: var(--wght-title);
  line-height: 1.1;
  white-space: nowrap;
}

.pub-meta {
  padding-left: 32px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
  line-height: 1.4;
}

.stack-arrow {
  display: flex;
  justify-content: center;
  color: var(--deck-factory);
  font-size: 20px;
}

.bot-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid var(--ui-border);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 14px;
}

.bot-ico {
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-text-highlighted);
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
