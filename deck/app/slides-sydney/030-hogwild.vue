<script setup lang="ts">
import { defineSlide } from '#imports'

/** Where work enters the factory, kept to a logo and a few words each. */
const inputs = [
  { label: 'Issues and PRs', icon: 'i-simple-icons-github' },
  { label: 'Errors', icon: 'i-simple-icons-sentry' },
  { label: 'CI', icon: 'i-simple-icons-githubactions' },
  { label: 'Site health', icon: 'i-lucide-chart-line' },
  { label: 'Dependencies', icon: 'i-simple-icons-renovate' },
]

/** What comes back out. The factory's work, then my call on it. */
const outputs = [
  { label: 'Merge-ready PRs', icon: 'i-lucide-git-pull-request' },
  { label: 'Issues', icon: 'i-lucide-circle-dot' },
  { label: 'Labels', icon: 'i-lucide-tag' },
]

/** What the factory does with each piece of work, in order. */
const steps = [
  { label: 'Triage', icon: 'i-lucide-list-filter' },
  { label: 'CI', icon: 'i-lucide-circle-x' },
  { label: 'Review', icon: 'i-lucide-scan-search' },
  { label: 'Fix', icon: 'i-lucide-wrench' },
  { label: 'Ship', icon: 'i-lucide-rocket' },
]

/** Agent tools and models: a logo file, or an Iconify icon. Jev's mark is TypeSafe AI's icon from typesafe.ai. */
const agentTools: { name: string, logo?: string, icon?: string, invert?: boolean }[] = [
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'Claude Code', logo: 'claude.svg' },
  { name: 'OpenCode', icon: 'i-simple-icons-opencode' },
  { name: 'Gemini', icon: 'i-logos-google-gemini-icon' },
  { name: 'GLM', logo: 'zai.svg', invert: true },
  { name: 'Jev', logo: 'typesafe.png' },
]

defineSlide({
  title: 'Findings in, merge-ready PRs out',
  layout: 'center',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <ol class="factory" aria-label="Issues, PRs, errors, CI, site health and dependencies feed Hogwild. Merge-ready PRs and issues come back for my decision.">
    <li class="side-group deck-rise">
      <h3 class="side-title">
        Event Stream
      </h3>
      <div class="side deck-panel">
        <ul>
          <li v-for="input in inputs" :key="input.label" class="item">
            <UIcon :name="input.icon" class="item-icon" aria-hidden="true" />
            {{ input.label }}
          </li>
        </ul>
      </div>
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
          <img v-if="tool.logo" :src="`/sources/sydney/${tool.logo}`" alt="" width="28" height="28" :class="{ invert: tool.invert }">
          <UIcon v-else-if="tool.icon" :name="tool.icon" class="size-7" aria-hidden="true" />
          {{ tool.name }}
        </li>
      </ul>
    </li>
    <li class="deck-fade flex" :style="{ '--i': 2 }" aria-hidden="true">
      <DeckFlowLink />
    </li>
    <li class="side-group deck-rise" :style="{ '--i': 2 }">
      <h3 class="side-title">
        GitHub
      </h3>
      <div class="side deck-panel">
        <p class="app">
          <span class="avatar">
            <img src="/sources/sydney/harlan-github-agent.png" alt="" width="40" height="40">
            <span class="avatar-badge" aria-hidden="true">
              <UIcon name="i-simple-icons-github" />
            </span>
          </span>
          <span class="app-name">harlan&#8209;github&#8209;agent</span>
          <span class="bot">bot</span>
        </p>
        <ul>
          <li v-for="output in outputs" :key="output.label" class="item" data-owner="factory">
            <UIcon :name="output.icon" class="item-icon" aria-hidden="true" />
            {{ output.label }}
          </li>
          <li class="item decide" data-owner="human">
            <DeckOwnerMark owner="human" :size="32" />
            I decide
          </li>
        </ul>
      </div>
    </li>
  </ol>
  <ol class="steps deck-fade" :style="{ '--i': 3 }" aria-label="Triage, CI, review, fix, ship">
    <template v-for="(step, index) in steps" :key="step.label">
      <li v-if="index" class="step-arrow" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right" />
      </li>
      <li class="step">
        <UIcon :name="step.icon" class="step-icon" aria-hidden="true" />
        {{ step.label }}
      </li>
    </template>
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

/* Each side's name sits above its card. */
.side-group {
  display: grid;
  gap: var(--deck-s-3);
}

.side-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
}

/* Both cards share one height, so the two titles sit on one line. */
.side {
  display: grid;
  align-content: center;
  min-height: 450px;
  padding: var(--deck-s-5) var(--deck-s-6);
}

.side ul {
  display: grid;
  gap: var(--deck-s-5);
}

/* One logo and a few words per row: easy to read from the back of the room. */
.item {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: var(--wght-title);
  line-height: 1.2;
  white-space: nowrap;
}

.item-icon {
  flex: 0 0 36px;
  width: 36px;
  height: 36px;
  color: var(--ui-text-toned);
}

.item[data-owner='factory'] .item-icon {
  color: var(--deck-factory);
}

/* Everything that comes out is posted by the factory's own GitHub App, never as me. */
.app {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
  margin-bottom: var(--deck-s-5);
  padding-bottom: var(--deck-s-5);
  border-bottom: 1px solid var(--ui-border);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1.2;
  white-space: nowrap;
}

/* The agent's avatar with GitHub's mark tucked under its corner: a GitHub App. */
.avatar {
  position: relative;
  flex: 0 0 40px;
  height: 40px;
}

.avatar img {
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--deck-factory);
}

.avatar-badge {
  position: absolute;
  right: -6px;
  bottom: -6px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-size: 18px;
}

.bot {
  padding: 0 var(--deck-s-2);
  border: 1px solid var(--ui-border-accented);
  border-radius: 999px;
  font-size: 0.75em;
}

/* My call, after the factory's work. */
.decide {
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
  color: var(--tone);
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

.steps {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--deck-s-5);
  margin-top: var(--deck-s-6);
}

.step {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
}

.step-icon {
  width: 32px;
  height: 32px;
  color: var(--deck-factory);
}

.step-arrow {
  display: inline-flex;
  color: var(--ui-text-dimmed);
  font-size: 28px;
}
</style>
