<script setup lang="ts">
import { defineSlide } from '#imports'

/** Where work enters the factory. GitHub is one source; scheduled checks are the rest. */
const inputs = [
  { icon: 'i-simple-icons-github', label: 'Issues and PRs', detail: 'From GitHub' },
  { icon: 'i-lucide-heart-pulse', label: 'Site health', detail: 'Daily check-ins' },
  { icon: 'i-simple-icons-sentry', label: 'Production errors', detail: 'Sentry' },
  { icon: 'i-lucide-circle-x', label: 'Failing CI', detail: 'CI review' },
  { icon: 'i-lucide-package', label: 'Dependencies', detail: 'Weekly updates' },
]

const agentTools = [
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'Claude Code', logo: 'claude.svg' },
  { name: 'GLM', logo: 'zai.svg', invert: true },
]

defineSlide({
  title: 'Findings in, merge-ready PRs out',
  layout: 'center',
  chapter: 'What I bought',
  loop: 'factory',
  notes: `2:35 → 2:55

Point down the inputs, then across to Hogwild and the merge-ready PR.

Say
GitHub issues and PRs are one input. The rest come from scheduled checks: site health, Sentry errors, failing CI, and dependency updates. A home server runs the factory and CI. Codex, Claude Code, and GLM handle the work. I decide what ships. That's what I bought. Here's what came back.

Sources
EVIDENCE.md E14–E16. Routine names from the Harlan GitHub Agent configuration.`,
})
</script>

<template>
  <ol class="factory" aria-label="GitHub, site health, Sentry, CI, and dependency updates feed Hogwild. Merge-ready PRs come back.">
    <li class="inputs deck-panel deck-rise">
      <ul class="grid gap-1">
        <li v-for="(input, index) in inputs" :key="input.label" class="input" :data-github="index === 0 || undefined">
          <span class="input-icon">
            <UIcon :name="input.icon" />
          </span>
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
        <div class="machine-glow" aria-hidden="true" />
        <img src="/sources/hogwild-hardware/minisforum-ms02-ultra-cutout.png" alt="Minisforum MS-02 Ultra" class="machine-image">
        <figcaption class="mt-4 text-center">
          <strong class="block text-[52px] leading-tight text-highlighted">Hogwild</strong>
          <span class="deck-label block">My home server · Minisforum MS-02 Ultra</span>
          <a href="https://hogwild.harlanzw.com" target="_blank" rel="noopener noreferrer" class="deck-link mt-3 inline-block font-mono text-[28px]">hogwild.harlanzw.com</a>
        </figcaption>
      </figure>
      <ul class="tools" aria-label="Agent tools and models">
        <li v-for="tool in agentTools" :key="tool.name" class="deck-pill">
          <img :src="`/sources/sydney/${tool.logo}`" alt="" width="30" height="30" :class="{ invert: tool.invert }">
          {{ tool.name }}
        </li>
      </ul>
    </li>
    <li class="deck-fade flex" :style="{ '--i': 2 }" aria-hidden="true">
      <DeckFlowLink />
    </li>
    <li class="end deck-panel deck-rise" :style="{ '--i': 2 }">
      <span class="end-icon">
        <UIcon name="i-lucide-git-pull-request" />
      </span>
      <strong>Merge&#8209;ready PRs</strong>
      <span class="deck-label">Back in GitHub for my decision</span>
    </li>
  </ol>
</template>

<style scoped>
.factory {
  display: grid;
  grid-template-columns: 1.25fr auto 1.45fr auto 1fr;
  align-items: center;
  gap: 28px;
  width: 100%;
  text-align: left;
}

.inputs {
  padding: 28px 32px;
}

.input {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 18px 8px;
}

.input + .input {
  border-top: 1px solid var(--ui-border);
}

.input strong {
  color: var(--ui-text-highlighted);
  font-size: 36px;
  line-height: 1.2;
  white-space: nowrap;
}

.input-icon {
  display: grid;
  flex: 0 0 76px;
  place-items: center;
  height: 76px;
  border-radius: 20px;
  background: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  color: var(--deck-factory);
  font-size: 40px;
}

.input[data-github] .input-icon {
  background: color-mix(in oklab, var(--ui-text) 10%, transparent);
  color: var(--ui-text-highlighted);
}

.end {
  display: grid;
  justify-items: center;
  gap: 14px;
  padding: 72px 24px;
  text-align: center;
}

.end strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 50px;
  line-height: 1.1;
  text-wrap: balance;
}

.end-icon {
  display: grid;
  place-items: center;
  width: 144px;
  height: 144px;
  margin-bottom: 12px;
  border-radius: 36px;
  background: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--deck-factory) 30%, transparent);
  color: var(--deck-factory);
  font-size: 76px;
}

.machine {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 28px;
}

.machine-glow {
  position: absolute;
  inset: 4% 10% 34%;
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in oklab, var(--deck-factory) 34%, transparent), transparent);
  filter: blur(24px);
}

.machine-image {
  position: relative;
  height: 500px;
  margin-inline: auto;
  object-fit: contain;
  filter: drop-shadow(0 32px 40px rgb(0 0 0 / 0.6));
}

.tools {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}
</style>
