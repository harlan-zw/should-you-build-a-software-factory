<script setup lang="ts">
import { defineSlide } from '#imports'

const workflowYaml = `name: Pulld

on:
  pull_request:
    types: [opened, synchronize, ready_for_review]
  issue_comment:
    types: [created, edited]
  issues:
    types: [opened, labeled]

permissions:
  id-token: write      # OIDC -> CF Relay
  contents: write
  pull-requests: write
  issues: write

jobs:
  pulld:
    uses: harlan-zw/pulld/.github/workflows/pulld.yml@v0
    secrets: inherit`

const configYaml = `preset: balanced # strict | balanced | frugal | rapid
verify: pnpm check
prConformance: true

reviewers:
  - correctness
  - security

mergeRisk:
  ignorePaths:
    - '**/dist/**'
    - '**/*.snap'
  sensitivePaths:
    - '**/migrations/**'
    - '**/auth/**'
    - '**/security/**'
    - 'relay/**'`

defineSlide({
  title: 'GitHub Actions powers everything',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    GitHub Actions powers everything
  </DeckHeading>

  <div class="snippets">
    <DeckSnippet
      class="gha-snippet deck-rise"
      path=".github/workflows/pulld.yml"
      lang="yaml"
      :code="workflowYaml"
      :focus="[12, 19]"
      tone="pass"
    />

    <DeckSnippet
      class="gha-snippet deck-rise"
      :style="{ '--i': 0.25 }"
      path=".pulld.yaml"
      lang="yaml"
      :code="configYaml"
      :focus="[1, 2]"
    />
  </div>
</template>

<style scoped>
.snippets {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  align-items: stretch;
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-4);
}

.gha-snippet {
  --snippet-fs: 19.5px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
}

.gha-snippet :deep(pre) {
  max-height: none;
  padding: var(--deck-s-3) 0;
  overflow: visible;
  line-height: 1.48;
}

.gha-snippet :deep(.snippet-line) {
  min-height: 1.48em;
}
</style>
