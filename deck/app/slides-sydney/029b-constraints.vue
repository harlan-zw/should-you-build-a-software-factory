<script setup lang="ts">
import { defineSlide } from '#imports'

interface PriorLogo {
  id: string
  name: string
  short: string
  icon?: string
  color?: string
  img?: string
  rounded?: boolean
}

const logos: PriorLogo[] = [
  { id: 'coderabbit', name: 'CodeRabbit', short: 'CodeRabbit', icon: 'i-simple-icons-coderabbit', color: '#ff570a' },
  { id: 'greptile', name: 'Greptile', short: 'Greptile', img: '/sources/sydney/greptile.png', rounded: true },
  { id: 'cursor', name: 'Cursor Bugbot', short: 'Cursor', icon: 'i-simple-icons-cursor' },
  { id: 'copilot', name: 'GitHub Copilot', short: 'Copilot', icon: 'i-simple-icons-githubcopilot' },
  { id: 'devin', name: 'Devin', short: 'Devin', img: '/sources/sydney/devin.svg' },
  { id: 'warp', name: 'Warp Oz', short: 'Warp Oz', icon: 'i-simple-icons-warp', color: '#01a4ff' },
  { id: 'openhands', name: 'OpenHands', short: 'OpenHands', img: '/sources/sydney/openhands.svg', rounded: true },
  { id: 'claude', name: 'Claude Code', short: 'Claude', img: '/sources/sydney/claude.svg' },
  { id: 'codex', name: 'Codex', short: 'Codex', img: '/sources/sydney/codex.svg' },
]

interface Constraint {
  title: string
  /**
   * Fact-checked Dec 2026:
   * - Self-hosted orchestrator: OpenHands (MIT self-hosted Docker/K8s; CodeRabbit/Greptile/Warp self-host is Enterprise-only).
   * - Use existing subscriptions: Claude (CLAUDE_CODE_OAUTH_TOKEN + Cloud) & Codex (Codex Cloud on ChatGPT Plus/Pro); OpenHands is BYOK API.
   * - Same Skills everywhere: Warp (shared rules), OpenHands (SKILL.md), Claude (CLAUDE.md/skills), Codex (AGENTS.md/skills).
   * - Leverage GitHub infrastructure: Copilot (native GH), OpenHands (label-triggered GH Resolver), Claude (claude-code-action), Codex (codex-action / GH integration).
   */
  supported: string[]
}

const constraints: Constraint[] = [
  {
    title: 'Self-hosted orchestrator',
    supported: ['openhands'],
  },
  {
    title: 'Use existing subscriptions',
    supported: ['claude', 'codex'],
  },
  {
    title: 'Same Skills everywhere',
    supported: ['warp', 'openhands', 'claude', 'codex'],
  },
  {
    title: 'Leverage GitHub infrastructure',
    supported: ['copilot', 'openhands', 'claude', 'codex'],
  },
  {
    title: 'Must not speak for me',
    supported: [],
  },
]

defineSlide({
  title: 'My constraints',
  chapter: 'How',
})
</script>

<template>
  <DeckHeading size="md">
    My constraints
  </DeckHeading>

  <div class="matrix" role="table" aria-label="Five design constraints compared across nine prior-art tools; no single tool satisfies all five">
    <div class="row head" role="row">
      <span class="deck-eyebrow" role="columnheader">Constraint</span>
      <div
        v-for="logo in logos"
        :key="logo.id"
        class="tool-head"
        role="columnheader"
        :title="logo.name"
      >
        <img v-if="logo.img" :src="logo.img" :alt="logo.name" width="32" height="32" class="tool-img" :class="{ rounded: logo.rounded }">
        <UIcon v-else-if="logo.icon" :name="logo.icon" class="tool-ico" :style="logo.color ? { color: logo.color } : undefined" aria-hidden="true" />
        <span class="tool-name">{{ logo.short }}</span>
      </div>
    </div>

    <div
      v-for="(item, index) in constraints"
      :key="item.title"
      class="row item deck-rise"
      role="row"
      :style="{ '--i': index * 0.16 }"
    >
      <strong class="row-title" role="rowheader">{{ item.title }}</strong>

      <div
        v-for="logo in logos"
        :key="logo.id"
        class="cell"
        role="cell"
        :aria-label="`${logo.name}: ${item.supported.includes(logo.id) ? 'supported' : 'not supported'}`"
      >
        <span class="sq" :data-on="item.supported.includes(logo.id) || undefined" aria-hidden="true" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.matrix {
  display: grid;
  width: 100%;
  margin-top: var(--deck-s-6);
}

.row {
  display: grid;
  grid-template-columns: minmax(480px, 1.35fr) repeat(9, minmax(0, 1fr));
  align-items: center;
  gap: var(--deck-s-2);
}

.head {
  align-items: end;
  padding-bottom: var(--deck-s-5);
  border-bottom: 1px solid var(--ui-border-accented);
}

.tool-head {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-2);
}

.tool-img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.tool-img.rounded {
  border-radius: 4px;
}

.tool-ico {
  width: 32px;
  height: 32px;
  color: var(--ui-text-highlighted);
}

.tool-name {
  color: var(--ui-text-toned);
  font-size: var(--deck-fs-caption);
  line-height: 1.1;
  text-align: center;
  white-space: nowrap;
}

.item {
  padding: var(--deck-s-5) 0;
  border-bottom: 1px solid var(--ui-border);
}

.row-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.cell {
  display: grid;
  place-items: center;
}

.sq {
  position: relative;
  display: block;
  width: 28px;
  height: 28px;
}

.sq[data-on] {
  background: var(--ui-text-highlighted);
}

.sq:not([data-on])::after {
  position: absolute;
  inset: 50% auto auto 50%;
  width: var(--deck-dot);
  height: var(--deck-dot);
  background: var(--ui-border-accented);
  content: '';
  translate: -50% -50%;
}
</style>
