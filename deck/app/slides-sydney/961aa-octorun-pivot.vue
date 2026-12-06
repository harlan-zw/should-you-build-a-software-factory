<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Mirrors Slide 14 (030-hogwild.vue), inverted for v2:
 * GitHub events and scheduled .github/workflows/*.yml cron files flow straight into
 * GitHub Actions (no tunnel or webhook server), and Cloudflare Relay fans LLM runs
 * out to Hogwild, Desktop, and Laptop over local agent subscriptions.
 */
const triggers = [
  { label: 'Issues & PRs', icon: 'i-simple-icons-github' },
  { label: 'Comments', icon: 'i-lucide-message-square' },
  { label: 'CI checks', icon: 'i-simple-icons-githubactions' },
]

const cronFiles = [
  { label: 'sentry.yml', icon: 'i-simple-icons-sentry' },
  { label: 'site-health.yml', icon: 'i-lucide-chart-line' },
  { label: 'deps.yml', icon: 'i-simple-icons-renovate' },
]

const loopSteps = [
  { label: 'CI', icon: 'i-lucide-circle-x' },
  { label: 'Review', icon: 'i-lucide-scan-search' },
  { label: 'Fix', icon: 'i-lucide-wrench' },
]

const runners: { label: string, img?: string, icon?: string }[] = [
  { label: 'Hogwild', img: '/sources/hogwild-hardware/minisforum-ms02-ultra-cutout.png' },
  { label: 'Desktop', icon: 'i-lucide-monitor' },
  { label: 'Laptop', icon: 'i-lucide-laptop' },
]

const harnesses: { name: string, logo?: string, icon?: string }[] = [
  { name: 'Claude', logo: 'claude.svg' },
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'OpenCode', icon: 'i-simple-icons-opencode' },
]

/** Top 3 GitHub event wires (y=57, 123, 189) converging into upper GitHub Actions hub (y=178). */
const eventPaths = [
  'M 0 57 C 52 57, 48 178, 100 178',
  'M 0 123 C 52 123, 48 178, 100 178',
  'M 0 189 C 52 189, 48 178, 100 178',
]

/** Bottom 3 scheduled workflow wires (y=309, 375, 441) converging into lower GitHub Actions hub (y=326). */
const cronPaths = [
  'M 0 309 C 52 309, 48 326, 100 326',
  'M 0 375 C 52 375, 48 326, 100 326',
  'M 0 441 C 52 441, 48 326, 100 326',
]

/** Right trunk through CF Relay (y=248), then symmetrical fan-out to Hogwild (104), Desktop (248), Laptop (392). */
const outPaths = [
  'M 0 248 L 176 248 C 218 248, 218 104, 260 104',
  'M 0 248 L 260 248',
  'M 0 248 L 176 248 C 218 248, 218 392, 260 392',
]

defineSlide({
  title: 'v2 architecture',
  layout: 'center',
  chapter: 'Spare',
  loop: 'factory',
})
</script>

<template>
  <div class="arch deck-rise" aria-label="v2 architecture mirroring Slide 14: GitHub events (Issues & PRs, Comments, CI checks) and scheduled workflow files (sentry.yml, site-health.yml, deps.yml, plus 5 more) trigger GitHub Actions directly through Triage, CI, Review, Fix, and Ship. Cloudflare Relay fans work out to Hogwild, Desktop, and Laptop running Claude, Codex, and OpenCode.">
    <section class="col left">
      <div class="group">
        <p class="col-label">
          <UIcon name="i-simple-icons-github" class="lbl-ico" aria-hidden="true" />
          GitHub events
        </p>
        <ul class="group-list">
          <li v-for="(item, index) in triggers" :key="item.label" class="node deck-panel deck-rise" :style="{ '--i': index * 0.15 }">
            <UIcon :name="item.icon" class="node-ico" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </div>

      <div class="group">
        <p class="col-label cron-label">
          <UIcon name="i-lucide-clock" class="lbl-ico" aria-hidden="true" />
          Scheduled (cron)
        </p>
        <ul class="group-list">
          <li v-for="(item, index) in cronFiles" :key="item.label" class="node cron-node deck-panel deck-rise" :style="{ '--i': 0.4 + index * 0.15 }">
            <UIcon :name="item.icon" class="node-ico" aria-hidden="true" />
            <span class="file-name">{{ item.label }}</span>
          </li>
        </ul>
        <p class="more-cron">
          + 5 more workflows
        </p>
      </div>
    </section>

    <svg class="bus in-bus" viewBox="0 0 100 496" preserveAspectRatio="none" aria-hidden="true">
      <path v-for="(d, i) in eventPaths" :key="`ev-b-${i}`" :d="d" class="wire" />
      <path v-for="(d, i) in eventPaths" :key="`ev-p-${i}`" :d="d" class="pulse" :style="{ animationDelay: `${i * 0.55}s` }" />
      <path v-for="(d, i) in cronPaths" :key="`cr-b-${i}`" :d="d" class="wire cron-wire" />
    </svg>

    <section class="hub deck-panel deck-rise" data-owner="factory" :style="{ '--i': 0.8 }">
      <div class="hub-top">
        <UIcon name="i-simple-icons-githubactions" class="gha-ico" aria-hidden="true" />
        <div class="hub-meta">
          <strong class="hub-name">GitHub Actions</strong>
          <code class="hub-dir">.github/workflows/</code>
        </div>
      </div>

      <div class="steps" aria-label="Triage into the CI, Review, Fix PR loop, then Ship">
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

    <div class="relay-wrap" aria-hidden="true">
      <svg class="bus out-bus" viewBox="0 0 260 496" preserveAspectRatio="none">
        <path v-for="(d, i) in outPaths" :key="`out-b-${i}`" :d="d" class="wire out" />
        <path v-for="(d, i) in outPaths" :key="`out-p-${i}`" :d="d" class="pulse out" :style="{ animationDelay: `${0.4 + i * 0.45}s` }" />
      </svg>
      <div class="proxy-pill">
        <UIcon name="i-simple-icons-cloudflare" class="cf-ico" />
        <span>CF Relay</span>
      </div>
    </div>

    <section class="col right">
      <p class="col-label right-lbl">
        Local runners
      </p>
      <ul class="runner-list">
        <li v-for="(runner, index) in runners" :key="runner.label" class="runner-node deck-panel deck-rise" data-owner="human" :style="{ '--i': 1.1 + index * 0.2 }">
          <img v-if="runner.img" :src="runner.img" alt="" class="runner-hw">
          <UIcon v-else-if="runner.icon" :name="runner.icon" class="node-ico human-ico" aria-hidden="true" />
          <span>{{ runner.label }}</span>
        </li>
      </ul>
      <ul class="harnesses" aria-label="Agent harnesses">
        <li v-for="h in harnesses" :key="h.name" class="harness">
          <img v-if="h.logo" :src="`/sources/sydney/${h.logo}`" alt="" width="18" height="18">
          <UIcon v-else-if="h.icon" :name="h.icon" class="h-ico" aria-hidden="true" />
          <span>{{ h.name }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.arch {
  display: grid;
  grid-template-columns: 280px 100px minmax(0, 1fr) 260px 268px;
  align-items: center;
  width: 100%;
  height: 496px;
  text-align: left;
}

.col.left {
  display: grid;
  align-content: space-between;
  min-width: 0;
  height: 496px;
}

.col.right {
  position: relative;
  min-width: 0;
  height: 380px;
}

.group {
  display: grid;
  gap: 8px;
}

.col-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 20px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.05em;
  line-height: 20px;
  text-transform: uppercase;
  white-space: nowrap;
}

.lbl-ico {
  width: 16px;
  height: 16px;
}

.cron-label {
  color: var(--ui-text-dimmed);
}

.right-lbl {
  position: absolute;
  top: -36px;
  left: 4px;
  color: var(--deck-human);
}

.group-list {
  display: grid;
  gap: 8px;
}

.node {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 58px;
  padding: 0 18px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 620;
  white-space: nowrap;
}

.cron-node {
  border-style: dashed;
  border-color: var(--ui-border-accented);
}

.file-name {
  font-family: var(--font-mono);
  font-size: 19px;
  font-weight: 500;
}

.more-cron {
  height: 18px;
  padding-left: 6px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 18px;
}

.runner-list {
  display: grid;
  align-content: space-between;
  height: 380px;
}

.runner-node {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 92px;
  padding: 0 22px;
  border-color: color-mix(in oklab, var(--deck-human) 42%, var(--ui-border));
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 620;
  white-space: nowrap;
}

.node-ico {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--ui-text-toned);
}

.human-ico {
  width: 26px;
  height: 26px;
  color: var(--deck-human);
}

.runner-hw {
  flex: none;
  width: 34px;
  height: 46px;
  object-fit: contain;
}

.harnesses {
  position: absolute;
  bottom: -42px;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 4px;
}

.harness {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 14px;
  white-space: nowrap;
}

.h-ico {
  width: 18px;
  height: 18px;
}

.bus {
  width: 100%;
  height: 496px;
  overflow: visible;
}

.in-bus {
  width: 100px;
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

.hub {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  height: 360px;
  padding: 36px 40px;
  border-color: color-mix(in oklab, var(--deck-factory) 45%, var(--ui-border));
}

.hub-top {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.gha-ico {
  flex: none;
  width: 84px;
  height: 84px;
  color: var(--ui-text-highlighted);
}

.hub-meta {
  display: grid;
  gap: 10px;
}

.hub-name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 48px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.hub-dir {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 21px;
}

.steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 18px;
  border-top: 1px solid var(--ui-border);
}

.pr-loop {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 9px 16px 5px;
  border: 1.5px dashed color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border-accented));
  border-radius: 14px;
  background: color-mix(in oklab, var(--deck-factory) 7%, transparent);
}

.loop-row {
  display: inline-flex;
  align-items: center;
  gap: 12px;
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

.relay-wrap {
  position: relative;
  width: 260px;
  height: 496px;
}

.proxy-pill {
  position: absolute;
  top: 50%;
  left: 94px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 16px;
  border: 1px solid color-mix(in oklab, #f38020 55%, var(--ui-border));
  border-radius: 10px;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  transform: translate(-50%, -50%);
}

.cf-ico {
  flex: none;
  width: 24px;
  height: 24px;
  color: #f38020;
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
