<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * GitHub's Merge status panel, redrawn from two real pull requests (captured 2 December 2026):
 * failing checks from harlan-zw/nuxt-seo#726, a conflict from harlan-zw/harlan-agent-kit#746.
 * Wording, check names, times and files are as GitHub showed them; the panel is trimmed to fit.
 */
const checks = [
  { name: 'CI / ci / lint', event: 'pull_request', detail: 'Failing after 30s' },
  { name: 'CI / ci / test', event: 'pull_request', detail: 'Failing after 29s' },
  { name: 'CI / ci / typecheck', event: 'pull_request', detail: 'Failing after 30s' },
  { name: 'CI / ci / build', event: 'pull_request', detail: 'Failing after 30s' },
]

const conflicts = ['pnpm-lock.yaml', 'pnpm-workspace.yaml']

defineSlide({
  title: 'Failing CI and conflicts',
  chapter: 'How',
})
</script>

<template>
  <WorkflowStep step="CI" />
  <DeckHeading size="md">
    Failing CI and conflicts
  </DeckHeading>
  <div class="ci">
    <div class="boxes">
      <figure class="gh deck-rise" aria-label="GitHub Merge status on nuxt-seo pull request 726: some checks were not successful, with lint, test, typecheck and build failing">
        <p class="url">
          github.com/harlan-zw/nuxt-seo/pull/726
        </p>
        <header class="gh-head">
          <span class="ring" aria-hidden="true" />
          <span>
            <strong>Some checks were not successful</strong>
            <span class="muted">11 failing, 1 neutral, 4 skipped, 4 successful checks</span>
          </span>
        </header>
        <ul class="gh-rows">
          <li v-for="check in checks" :key="check.name" class="gh-row">
            <UIcon name="i-lucide-circle-x" class="fail" aria-hidden="true" />
            <UIcon name="i-simple-icons-github" class="app" aria-hidden="true" />
            <span class="name">{{ check.name }} <span class="muted">({{ check.event }})</span></span>
            <span class="muted time">{{ check.detail }}</span>
            <span class="required">Required</span>
          </li>
        </ul>
      </figure>
      <figure class="gh deck-rise" :style="{ '--i': 1 }" aria-label="GitHub Merge status on harlan-agent-kit pull request 746: this branch has conflicts that must be resolved, in pnpm-lock.yaml and pnpm-workspace.yaml">
        <p class="url">
          github.com/harlan-zw/harlan-agent-kit/pull/746
        </p>
        <div class="conflict">
          <span class="alert" aria-hidden="true">
            <UIcon name="i-lucide-triangle-alert" />
          </span>
          <div class="conflict-body">
            <strong>This branch has conflicts that must be resolved</strong>
            <p class="muted">
              It's <span class="link">68 commits</span> behind (base commit: <code>5214a51</code>)
            </p>
            <p class="muted">
              Use the <span class="link">web editor</span> or the command line to resolve conflicts before continuing.
            </p>
            <ul class="files">
              <li v-for="file in conflicts" :key="file">
                <UIcon name="i-lucide-file" aria-hidden="true" />
                <code>{{ file }}</code>
              </li>
            </ul>
            <span class="button">Resolve conflicts</span>
          </div>
        </div>
      </figure>
    </div>
    <div class="links deck-fade" :style="{ '--i': 2 }" aria-hidden="true">
      <span class="down flex">
        <DeckFlowLink />
      </span>
      <span class="down flex">
        <DeckFlowLink />
      </span>
    </div>
    <div class="pickups">
      <div class="pickup deck-panel deck-rise" data-owner="factory" :style="{ '--i': 2 }">
        <UIcon name="i-lucide-wrench" class="pickup-icon" aria-hidden="true" />
        <div class="pickup-body">
          <strong>pulld</strong>
          <span class="pickup-sub"><code>ci-review</code> · <code>@pulld repair</code> · in-runner <code>bwrap verify</code></span>
        </div>
      </div>
      <div class="pickup deck-panel deck-rise" data-owner="factory" :style="{ '--i': 2.5 }">
        <UIcon name="i-lucide-git-merge" class="pickup-icon" aria-hidden="true" />
        <div class="pickup-body">
          <strong>harlan-github-agent</strong>
          <span class="pickup-sub">Layer 2 · fleet-wide PR merge conflicts</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ci {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-4);
  margin-top: var(--deck-s-4);
}

.boxes {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: start;
  gap: var(--deck-s-5);
  width: 100%;
}

/* GitHub's dark theme, at slide size: its own colours and system font, so it reads as the real panel. */
.gh {
  --gh-bg: #0d1117;
  --gh-border: #3d444d;
  --gh-fg: #f0f6fc;
  --gh-muted: #9198a1;
  --gh-danger: #f85149;
  --gh-success: #3fb950;
  --gh-link: #4493f8;

  overflow: hidden;
  margin: 0;
  border: 1px solid var(--gh-border);
  border-radius: 14px;
  background: var(--gh-bg);
  color: var(--gh-fg);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
  font-size: 22px;
  line-height: 1.4;
  box-shadow: 0 28px 56px -32px rgb(0 0 0 / 0.65);
}

.url {
  padding: 10px 20px;
  border-bottom: 1px solid var(--gh-border);
  color: var(--gh-muted);
  font-family: var(--font-mono);
  font-size: 18px;
}

.muted {
  color: var(--gh-muted);
}

.gh-head {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  border-bottom: 1px solid var(--gh-border);
}

.gh-head strong {
  display: block;
  font-size: 25px;
}

.gh-head .muted {
  font-size: 20px;
}

/* GitHub's status ring: mostly failing red, a slice of passing green. */
.ring {
  flex: 0 0 44px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: conic-gradient(var(--gh-success) 0 25%, var(--gh-danger) 27% 98%, var(--gh-success) 98%);
  mask: radial-gradient(circle, transparent 13px, #000 14px);
}

.gh-row {
  display: grid;
  grid-template-columns: 26px 26px auto 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 12px 22px;
}

.gh-row + .gh-row {
  border-top: 1px solid var(--gh-border);
}

.fail {
  width: 26px;
  height: 26px;
  color: var(--gh-danger);
}

.app {
  width: 24px;
  height: 24px;
}

.name {
  white-space: nowrap;
}

.time {
  overflow: hidden;
  font-size: 19px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.required {
  padding: 0 10px;
  border: 1px solid var(--gh-border);
  border-radius: 999px;
  color: var(--gh-muted);
  font-size: 17px;
}

.conflict {
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 16px;
  padding: 20px 22px;
}

.alert {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--gh-fg);
  color: var(--gh-bg);
  font-size: 26px;
}

.conflict-body {
  display: grid;
  gap: 6px;
}

.conflict-body strong {
  font-size: 25px;
}

.link {
  color: var(--gh-link);
}

.conflict code,
.files code {
  font-family: var(--font-mono);
  font-size: 0.9em;
}

.files {
  display: grid;
  gap: 8px;
  margin-block: 8px;
}

.files li {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--gh-fg);
}

.button {
  padding: 8px;
  border: 1px solid var(--gh-border);
  border-radius: 8px;
  background: #212830;
  font-weight: 600;
  text-align: center;
}

.links {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  justify-items: center;
  gap: var(--deck-s-5);
  width: 100%;
}

.down {
  margin-block: var(--deck-s-2);
  rotate: 90deg;
}

.pickups {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: var(--deck-s-5);
  width: 100%;
}

.pickup {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  padding: var(--deck-s-4) var(--deck-s-5);
  color: var(--ui-text-highlighted);
}

.pickup-body {
  display: grid;
  gap: 6px;
}

.pickup-body strong {
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  line-height: 1.1;
}

.pickup-sub {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 19px;
  line-height: 1.3;
}

.pickup-sub code {
  color: var(--deck-factory);
}

.pickup-icon {
  flex: none;
  width: 36px;
  height: 36px;
  color: var(--deck-factory);
}
</style>
