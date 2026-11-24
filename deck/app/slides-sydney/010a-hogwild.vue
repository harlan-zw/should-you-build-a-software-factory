<script setup lang="ts">
import { defineSlide } from '#imports'

const agentTools = [
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'Claude Code', logo: 'claude.svg' },
  { name: 'GLM', logo: 'zai.svg', invert: true },
]

defineSlide({
  title: 'I built a factory to move issues and PRs',
  chapter: 'Why I built it',
  loop: 'factory',
  notes: `0:20 → 0:45

Point left to right · GitHub issue → Hogwild → checked PR.

Say
GitHub queues the work. Hogwild runs the factory and CI. Codex, Claude Code, and GLM handle the work. I decide what ships.

Sources
EVIDENCE.md E14–E16`,
})
</script>

<template>
  <DeckHeading size="md">
    I built a factory to move issues and PRs
  </DeckHeading>
  <ol class="factory" aria-label="GitHub issues go to Hogwild. Checked PRs come back.">
    <li class="end deck-panel deck-rise">
      <span class="end-icon">
        <UIcon name="i-simple-icons-github" />
      </span>
      <strong>Issues and scheduled work</strong>
      <span class="deck-label">Queued in GitHub</span>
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
          <span class="deck-label">My home server · Minisforum MS-02 Ultra</span>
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
      <strong>Checked PRs</strong>
      <span class="deck-label">Back in GitHub for my decision</span>
    </li>
  </ol>
</template>

<style scoped>
.factory {
  display: grid;
  grid-template-columns: 1fr auto 1.5fr auto 1fr;
  align-items: center;
  gap: 24px;
}

.end {
  display: grid;
  justify-items: center;
  gap: 14px;
  padding: 56px 32px;
  text-align: center;
}

.end strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 42px;
  line-height: 1.15;
}

.end-icon {
  display: grid;
  place-items: center;
  width: 120px;
  height: 120px;
  margin-bottom: 8px;
  border-radius: 30px;
  background: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--deck-factory) 30%, transparent);
  color: var(--deck-factory);
  font-size: 64px;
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
  height: 380px;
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
