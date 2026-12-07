<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * GitHub's Merge status panel, redrawn from two real pull requests (captured 2 December 2026):
 * failing checks from harlan-zw/nuxt-seo#726, a conflict from harlan-zw/harlan-agent-kit#746.
 * Wording, check names, times and files are as GitHub showed them; the panel is trimmed to fit.
 */
const checks = [
  { name: 'CI / lint', detail: 'Failed in 30s' },
  { name: 'CI / test', detail: 'Failed in 29s' },
  { name: 'CI / build', detail: 'Failed in 30s' },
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
          <span class="url-dot" aria-hidden="true" />
          github.com/harlan-zw/nuxt-seo/pull/726
        </p>
        <header class="gh-head">
          <span class="ring" aria-hidden="true" />
          <span>
            <strong>Some checks failed</strong>
            <span class="muted">3 failing checks</span>
          </span>
        </header>
        <ul class="gh-rows">
          <li v-for="check in checks" :key="check.name" class="gh-row">
            <UIcon name="i-lucide-circle-x" class="fail" aria-hidden="true" />
            <UIcon name="i-simple-icons-github" class="app" aria-hidden="true" />
            <span class="name">{{ check.name }}</span>
            <span class="muted time">{{ check.detail }}</span>
            <span class="required">Required</span>
          </li>
        </ul>
      </figure>
      <figure class="gh deck-rise" :style="{ '--i': 1 }" aria-label="GitHub Merge status on harlan-agent-kit pull request 746: this branch has conflicts that must be resolved, in pnpm-lock.yaml and pnpm-workspace.yaml">
        <p class="url">
          <span class="url-dot" aria-hidden="true" />
          github.com/harlan-zw/harlan-agent-kit/pull/746
        </p>
        <div class="conflict">
          <span class="alert" aria-hidden="true">
            <UIcon name="i-lucide-triangle-alert" />
          </span>
          <div class="conflict-body">
            <strong>This branch has conflicts</strong>
            <p class="muted">
              <span class="link">68 commits</span> behind <code>main</code>
            </p>
            <ul class="files">
              <li v-for="file in conflicts" :key="file">
                <UIcon name="i-lucide-file" aria-hidden="true" />
                <code>{{ file }}</code>
              </li>
            </ul>
          </div>
        </div>
      </figure>
    </div>
    <span class="down deck-fade flex" :style="{ '--i': 2 }" aria-hidden="true">
      <DeckFlowLink />
    </span>
    <p class="pickup deck-panel deck-surface-emphasis deck-rise" :style="{ '--i': 2 }">
      <DeckGlyph name="verify" owner="factory" :size="26" class="pickup-icon" />
      The factory picks it up
    </p>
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
  box-shadow: var(--elevation-overlay);
}

.url {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
  padding: var(--deck-s-2) var(--deck-s-4);
  border-bottom: 1px solid var(--gh-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  line-height: 1;
}

.url-dot {
  flex: none;
  width: var(--deck-s-2);
  height: var(--deck-s-2);
  background: var(--ui-border-accented);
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

.down {
  margin-block: var(--deck-s-3);
  rotate: 90deg;
}

.pickup {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-4);
  padding: var(--deck-s-5) var(--deck-s-6);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  white-space: nowrap;
}

.pickup-icon {
  color: var(--ui-text-toned);
}
</style>
