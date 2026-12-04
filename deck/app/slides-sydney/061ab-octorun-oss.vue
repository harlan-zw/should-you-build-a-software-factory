<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Open-source release slide: minimal workflow + bridge command + 3 plain takeaways.
 * Kept name-neutral while the final package name is still undecided.
 */
const workflowYaml = `on:
  pull_request:
  issues:
  schedule:
    - cron: '0 9 * * *'

jobs:
  agent:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: harlan-zw/agent@v1
        with:
          model: claude-opus-5-5`

const points = [
  { title: 'Open-source', detail: 'Build your own factory on GitHub Actions.' },
  { title: 'No home server', detail: 'Run the bridge from a laptop.' },
  { title: 'Your subscriptions', detail: 'Claude, Codex, or OpenCode.' },
]

defineSlide({
  title: 'Roll your own',
  chapter: 'What next?',
})
</script>

<template>
  <header class="head-line">
    <DeckHeading size="md">
      Roll your own
    </DeckHeading>
    <span class="soon deck-fade">Open-source · coming soon</span>
  </header>

  <div class="oss">
    <div class="code-col deck-rise">
      <DeckSnippet
        :code="workflowYaml"
        lang="yaml"
        path=".github/workflows/agent.yml"
        caption="GitHub Actions workflow"
      />
      <div class="bridge-cli deck-panel">
        <span class="chev">❯</span> agent bridge
      </div>
    </div>

    <ul class="points">
      <li v-for="(point, index) in points" :key="point.title" class="point deck-rise" :style="{ '--i': index + 1 }">
        <strong class="pt-title">{{ point.title }}</strong>
        <p class="pt-detail">
          {{ point.detail }}
        </p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.head-line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-5);
}

.soon {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
}

.oss {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: var(--deck-s-8);
  margin-top: var(--deck-s-6);
}

.code-col {
  display: grid;
  gap: var(--deck-s-4);
}

.code-col :deep(pre) {
  max-height: none;
  overflow: hidden;
  font-size: 21px;
  line-height: 1.55;
}

.bridge-cli {
  padding: 18px 24px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 600;
}

.chev {
  color: var(--deck-human);
  margin-right: 10px;
}

.points {
  display: grid;
  gap: var(--deck-s-7);
}

.point {
  display: grid;
  gap: var(--deck-s-2);
}

.pt-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
}

.pt-detail {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-lead);
  line-height: 1.3;
}
</style>
