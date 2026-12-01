<script setup lang="ts">
import { defineSlide } from '#imports'

/** Where work enters the factory. GitHub is one source, with no owner; the factory's scheduled checks are the rest. */
const inputs = [
  { owner: 'neutral', label: 'Issues and PRs', detail: 'From GitHub' },
  { owner: 'factory', label: 'Site health', detail: 'Daily check-ins' },
  { owner: 'factory', label: 'Production errors', detail: 'Sentry' },
  { owner: 'factory', label: 'Failing CI', detail: 'CI review' },
  { owner: 'factory', label: 'Dependencies', detail: 'Weekly updates' },
] as const

const agentTools = [
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'Claude Code', logo: 'claude.svg' },
  { name: 'GLM', logo: 'zai.svg', invert: true },
]

defineSlide({
  title: 'Findings in, merge-ready PRs out',
  layout: 'center',
  chapter: 'The factory',
  loop: 'factory',
  notes: `3:45 → 4:10

The room console QR stays in the corner. Point down the inputs, then across to Hogwild and the merge-ready PR.

Say
GitHub issues and PRs are one input. The rest come from scheduled checks: site health, Sentry errors, failing CI, and dependency updates. A home server runs the factory and CI. Codex and GLM handle the factory's work, and I drive Claude Code myself. I decide what ships. Here's how it runs.

If asked
The controller supports Codex and OpenCode, and OpenCode reaches GLM. Claude Code is not a factory provider. I use it directly, in terminals opened from the same dashboard.

Sources
EVIDENCE.md E15 and E16. Routine names from the Harlan GitHub Agent configuration.`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <ol class="factory" aria-label="GitHub, site health, Sentry, CI, and dependency updates feed Hogwild. Merge-ready PRs come back.">
    <li class="inputs deck-panel deck-rise">
      <ul>
        <li v-for="input in inputs" :key="input.label" class="input">
          <DeckOwnerMark :owner="input.owner" :size="32" />
          <span>
            <strong>{{ input.label }}</strong>
            <span class="deck-source block">{{ input.detail }}</span>
          </span>
        </li>
      </ul>
    </li>
    <li class="deck-fade flex" :style="{ '--i': 1 }" aria-hidden="true">
      <DeckFlowLink />
    </li>
    <li class="machine deck-rise" :style="{ '--i': 1 }">
      <figure class="m-0">
        <img src="/sources/hogwild-hardware/minisforum-ms02-ultra-cutout.png" alt="Minisforum MS-02 Ultra" class="machine-image">
        <figcaption class="caption">
          <strong class="deck-card-title deck-t-card block">Hogwild</strong>
          <span class="deck-label block">My home server · Minisforum MS-02 Ultra</span>
          <a href="https://hogwild.harlanzw.com" target="_blank" rel="noopener noreferrer" class="deck-link deck-t-small inline-block font-mono">hogwild.harlanzw.com</a>
        </figcaption>
      </figure>
      <ul class="tools" aria-label="Agent tools and models">
        <li v-for="tool in agentTools" :key="tool.name" class="tool">
          <img :src="`/sources/sydney/${tool.logo}`" alt="" width="28" height="28" :class="{ invert: tool.invert }">
          {{ tool.name }}
        </li>
      </ul>
    </li>
    <li class="deck-fade flex" :style="{ '--i': 2 }" aria-hidden="true">
      <DeckFlowLink />
    </li>
    <li class="end deck-panel deck-rise" :style="{ '--i': 2 }">
      <span class="end-line">
        <DeckOwnerMark owner="factory" />
        <strong class="deck-card-title">Merge&#8209;ready PRs</strong>
      </span>
      <span class="end-line" data-owner="human">
        <DeckOwnerMark owner="human" />
        <span class="deck-label">Back in GitHub for my decision</span>
      </span>
    </li>
  </ol>
</template>

<style scoped>
.factory {
  display: grid;
  grid-template-columns: 1.25fr auto 1.45fr auto 1fr;
  align-items: center;
  gap: var(--deck-s-4);
  width: 100%;
  text-align: left;
}

.inputs {
  padding: var(--deck-s-4) var(--deck-s-5);
}

.input {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  align-items: start;
  gap: var(--deck-s-4);
  padding-block: var(--deck-s-4);
}

.input + .input {
  border-top: 1px solid var(--ui-border);
}

.input :deep(.mark) {
  margin-top: 6px;
}

.input strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  line-height: 1.2;
  white-space: nowrap;
}

.machine {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-5);
}

.machine-image {
  height: 480px;
  margin-inline: auto;
  object-fit: contain;
}

.caption {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-1);
  margin-top: var(--deck-s-4);
  text-align: center;
}

.tools {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--deck-s-5);
}

.tool {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.end {
  display: grid;
  gap: var(--deck-s-6);
  padding: var(--deck-s-7) var(--deck-s-5);
}

.end-line {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  align-items: start;
  gap: var(--deck-s-4);
}

.end-line :deep(.mark) {
  margin-top: 4px;
}

.end-line[data-owner='human'] .deck-label {
  color: var(--tone);
}
</style>
