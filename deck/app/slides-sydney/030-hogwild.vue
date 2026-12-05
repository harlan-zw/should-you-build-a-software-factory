<script setup lang="ts">
import { defineSlide } from '#imports'

/** Live GitHub triggers: signed webhooks via Cloudflare Tunnel + Caddy, backed by polling. */
const webhooks = [
  { label: 'Issues & PRs', icon: 'i-simple-icons-github' },
  { label: 'Comments', icon: 'i-lucide-message-square' },
  { label: 'CI checks', icon: 'i-simple-icons-githubactions' },
]

/** Scheduled routines triggered by Hogwild's internal cron scheduler (8 total). */
const scheduled = [
  { label: 'Sentry errors', icon: 'i-simple-icons-sentry' },
  { label: 'Site health', icon: 'i-lucide-chart-line' },
  { label: 'Dependencies', icon: 'i-simple-icons-renovate' },
]

/** What comes back out onto GitHub from the v1 factory. */
const outputs = [
  { label: 'Merge-ready PRs', icon: 'i-lucide-git-pull-request' },
  { label: 'Review findings', icon: 'i-lucide-scan-search' },
  { label: 'Triaged issues', icon: 'i-lucide-circle-dot' },
]

const steps = [
  { label: 'Triage', icon: 'i-lucide-list-filter' },
  { label: 'CI', icon: 'i-lucide-circle-x' },
  { label: 'Review', icon: 'i-lucide-scan-search' },
  { label: 'Fix', icon: 'i-lucide-wrench' },
  { label: 'Ship', icon: 'i-lucide-rocket' },
]

const agentTools: { name: string, logo?: string, icon?: string, invert?: boolean }[] = [
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'Claude Code', logo: 'claude.svg' },
  { name: 'OpenCode', icon: 'i-simple-icons-opencode' },
  { name: 'Gemini', icon: 'i-logos-google-gemini-icon' },
  { name: 'GLM', logo: 'zai.svg', invert: true },
  { name: 'Jev', logo: 'typesafe.png' },
]

/** Webhook paths (top 3 cards -> CF Tunnel midpoint -> Hogwild). */
const webhookPaths = [
  'M 0 58 C 40 58, 36 128, 78 128 L 166 128 C 194 128, 198 198, 230 198',
  'M 0 128 L 166 128 C 194 128, 198 198, 230 198',
  'M 0 198 C 40 198, 36 128, 78 128 L 166 128 C 194 128, 198 198, 230 198',
]

/** Scheduled cron paths (bottom 3 cards -> dashed line into Hogwild). */
const cronPaths = [
  'M 0 326 C 95 326, 135 370, 230 370',
  'M 0 396 C 95 396, 135 370, 230 370',
  'M 0 466 C 95 466, 135 370, 230 370',
]

/** Diverging output paths from Hogwild to GitHub. */
const outPaths = [
  'M 0 265 C 52 265, 48 118, 100 118',
  'M 0 265 L 100 265',
  'M 0 265 C 52 265, 48 442, 100 442',
]

defineSlide({
  title: 'Findings in, merge-ready PRs out',
  layout: 'center',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <div class="arch deck-rise" aria-label="v1 architecture: GitHub issues, PRs, and CI arrive via Cloudflare Tunnel and Caddy webhooks; Sentry, site health, and dependencies run on a cron schedule. Hogwild runs Codex, Claude Code, OpenCode, Gemini, GLM, and Jev through Triage, CI, Review, Fix, and Ship, writing merge-ready PRs, triaged issues, and state labels back to GitHub.">
    <section class="col left">
      <div class="group">
        <p class="col-label">
          <UIcon name="i-lucide-webhook" class="lbl-ico" aria-hidden="true" />
          Webhooks + poll
        </p>
        <ul class="group-list">
          <li v-for="(item, index) in webhooks" :key="item.label" class="node deck-panel deck-rise" :style="{ '--i': index * 0.2 }">
            <UIcon :name="item.icon" class="node-ico" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </div>

      <div class="group">
        <p class="col-label cron-label">
          <UIcon name="i-lucide-clock" class="lbl-ico" aria-hidden="true" />
          Scheduled
        </p>
        <ul class="group-list">
          <li v-for="(item, index) in scheduled" :key="item.label" class="node cron-node deck-panel deck-rise" :style="{ '--i': 0.5 + index * 0.2 }">
            <UIcon :name="item.icon" class="node-ico" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <div class="in-bus-wrap" aria-hidden="true">
      <svg class="bus in-bus" viewBox="0 0 230 530" preserveAspectRatio="none">
        <path v-for="(d, i) in webhookPaths" :key="`wh-base-${i}`" :d="d" class="wire" />
        <path v-for="(d, i) in webhookPaths" :key="`wh-pulse-${i}`" :d="d" class="pulse" :style="{ animationDelay: `${i * 0.6}s` }" />
        <path v-for="(d, i) in cronPaths" :key="`cr-base-${i}`" :d="d" class="wire cron-wire" />
      </svg>
      <div class="proxy-pill">
        <UIcon name="i-simple-icons-cloudflare" class="cf-ico" />
        <span>CF Tunnel<br><small>Caddy /webhook</small></span>
      </div>
    </div>

    <section class="hub deck-panel deck-rise" data-owner="factory" :style="{ '--i': 1 }">
      <div class="hub-top">
        <img src="/sources/hogwild-hardware/minisforum-ms02-ultra-cutout.png" alt="Minisforum MS-02 Ultra" class="hw-img">
        <div class="hub-meta">
          <strong class="hub-name">Hogwild</strong>
          <span class="hub-sub">Minisforum MS-02 Ultra</span>
          <a href="https://hogwild.harlanzw.com" target="_blank" rel="noopener noreferrer" class="hub-url">hogwild.harlanzw.com</a>
          <ul class="tools" aria-label="Agent tools and models">
            <li v-for="tool in agentTools" :key="tool.name" class="tool">
              <img v-if="tool.logo" :src="`/sources/sydney/${tool.logo}`" alt="" width="22" height="22" :class="{ invert: tool.invert }">
              <UIcon v-else-if="tool.icon" :name="tool.icon" class="tool-ico" aria-hidden="true" />
              <span>{{ tool.name }}</span>
            </li>
          </ul>
        </div>
      </div>

      <ol class="steps" aria-label="Triage, CI, review, fix, ship">
        <template v-for="(step, index) in steps" :key="step.label">
          <li v-if="index" class="step-sep" aria-hidden="true">
            →
          </li>
          <li class="step">
            <UIcon :name="step.icon" class="step-ico" aria-hidden="true" />
            <span>{{ step.label }}</span>
          </li>
        </template>
      </ol>
    </section>

    <svg class="bus out-bus" viewBox="0 0 100 530" preserveAspectRatio="none" aria-hidden="true">
      <path v-for="(d, i) in outPaths" :key="`out-base-${i}`" :d="d" class="wire out" />
      <path v-for="(d, i) in outPaths" :key="`out-pulse-${i}`" :d="d" class="pulse out" :style="{ animationDelay: `${0.5 + i * 0.45}s` }" />
    </svg>

    <section class="col right">
      <p class="col-label truth-label">
        <UIcon name="i-simple-icons-github" class="lbl-ico" aria-hidden="true" />
        GitHub · source of truth
      </p>
      <ul class="group-list outputs">
        <li v-for="(output, index) in outputs" :key="output.label" class="node deck-panel deck-rise" data-owner="factory" :style="{ '--i': 1.4 + index * 0.25 }">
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
  grid-template-columns: 290px 210px minmax(0, 1fr) 88px 315px;
  align-items: center;
  width: 100%;
  height: 580px;
  text-align: left;
}

.col {
  display: grid;
  height: 530px;
}

.col.left {
  align-content: space-between;
  gap: var(--deck-s-3);
}

.col.right {
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: var(--deck-s-3);
}

.truth-label {
  color: var(--ui-text-highlighted);
}

.truth-note {
  color: var(--ui-text-toned);
}

.group {
  display: grid;
  gap: 8px;
}

.col-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.lbl-ico {
  width: 17px;
  height: 17px;
}

.cron-label {
  color: var(--ui-text-dimmed);
}

.group-list {
  display: grid;
  gap: 8px;
}

.group-list.outputs {
  align-content: space-around;
  height: 100%;
}

.node {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 62px;
  padding: 0 18px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 620;
  white-space: nowrap;
}

.col.right .node {
  height: 74px;
  font-size: 24px;
}

.more-cron {
  padding-left: 6px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 15px;
}

.cron-node {
  border-style: dashed;
  border-color: var(--ui-border-accented);
}

.node-ico {
  flex: none;
  width: 26px;
  height: 26px;
  color: var(--ui-text-toned);
}

.factory-ico {
  color: var(--deck-factory);
}

.in-bus-wrap {
  position: relative;
  width: 210px;
  height: 530px;
}

.bus {
  width: 100%;
  height: 530px;
  overflow: visible;
}

.out-bus {
  width: 88px;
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
  stroke: color-mix(in oklab, var(--deck-factory) 38%, var(--ui-border-accented));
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
  top: 98px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border: 1px solid color-mix(in oklab, #f38020 55%, var(--ui-border));
  border-radius: 10px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  transform: translateX(-52%);
}

.proxy-pill small {
  color: var(--ui-text-toned);
  font-size: 12px;
  font-weight: 400;
}

.cf-ico {
  flex: none;
  width: 24px;
  height: 24px;
  color: #f38020;
}

.cron-tag {
  position: absolute;
  top: 374px;
  left: 50%;
  padding: 3px 10px;
  border: 1px dashed var(--ui-border-accented);
  border-radius: 6px;
  background: var(--ui-bg);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 13px;
  transform: translateX(-50%);
}

.hub {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  height: 530px;
  padding: var(--deck-s-6);
  border-color: color-mix(in oklab, var(--deck-factory) 45%, var(--ui-border));
}

.hub-top {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-5);
}

.hw-img {
  width: 200px;
  height: 250px;
  object-fit: contain;
}

.hub-meta {
  display: grid;
  align-content: center;
  gap: var(--deck-s-2);
}

.hub-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.hub-sub {
  color: var(--ui-text-toned);
  font-size: 24px;
}

.hub-url {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 20px;
  text-decoration: none;
}

.tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-2) var(--deck-s-4);
  margin-top: var(--deck-s-3);
  padding-top: var(--deck-s-3);
  border-top: 1px solid var(--ui-border);
}

.tool {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 17px;
}

.tool-ico {
  width: 22px;
  height: 22px;
}

/* Clean hairline row using the deck's square cell atom — no nested tinted card. */
.steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-2);
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.step {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: var(--wght-title);
  white-space: nowrap;
}

.step-ico {
  width: 24px;
  height: 24px;
  color: var(--deck-factory);
}

.step-sep {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 20px;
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
