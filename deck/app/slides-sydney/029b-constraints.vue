<script setup lang="ts">
import { defineSlide } from '#imports'

interface PriorLogo {
  id: string
  name: string
  icon?: string
  color?: string
  img?: string
  rounded?: boolean
}

const logos: PriorLogo[] = [
  { id: 'coderabbit', name: 'CodeRabbit', icon: 'i-simple-icons-coderabbit', color: '#ff570a' },
  { id: 'greptile', name: 'Greptile', img: '/sources/sydney/greptile.png', rounded: true },
  { id: 'cursor', name: 'Cursor Bugbot', icon: 'i-simple-icons-cursor' },
  { id: 'copilot', name: 'GitHub Copilot', icon: 'i-simple-icons-githubcopilot' },
  { id: 'devin', name: 'Devin', img: '/sources/sydney/devin.svg' },
  { id: 'warp', name: 'Warp Oz', icon: 'i-simple-icons-warp', color: '#01a4ff' },
  { id: 'openhands', name: 'OpenHands', img: '/sources/sydney/openhands.svg', rounded: true },
  { id: 'claude', name: 'Claude Code', img: '/sources/sydney/claude.svg' },
  { id: 'codex', name: 'Codex', img: '/sources/sydney/codex.svg' },
]

interface Constraint {
  title: string
  icon: string
  /**
   * Fact-checked Dec 2026:
   * - Run locally: OpenHands (MIT self-hosted Docker/K8s; CodeRabbit/Greptile/Warp self-host is Enterprise-only).
   * - Subscription models: Claude (CLAUDE_CODE_OAUTH_TOKEN + Cloud) & Codex (Codex Cloud on ChatGPT Plus/Pro); OpenHands is BYOK API.
   * - Workflow parity: Warp (shared rules), OpenHands (SKILL.md), Claude (CLAUDE.md/skills), Codex (AGENTS.md/skills).
   * - GitHub source of truth: Copilot (native GH), OpenHands (label-triggered GH Resolver), Claude (claude-code-action in GH).
   */
  supported: string[]
}

const constraints: Constraint[] = [
  {
    title: 'Run locally',
    icon: 'i-lucide-server',
    supported: ['openhands'],
  },
  {
    title: 'Subscriptions without breaking ToS',
    icon: 'i-lucide-credit-card',
    supported: ['claude', 'codex'],
  },
  {
    title: 'Agents run the same',
    icon: 'i-lucide-arrow-left-right',
    supported: ['warp', 'openhands', 'claude', 'codex'],
  },
  {
    title: 'Leverage GitHub infrastructure',
    icon: 'i-simple-icons-github',
    supported: ['copilot', 'openhands', 'claude'],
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
  <ol class="constraints" aria-label="Four design constraints for the software factory, showing which prior-art tools support each constraint">
    <li
      v-for="(item, index) in constraints"
      :key="item.title"
      class="card deck-panel deck-rise"
      :style="{ '--i': index * 0.25 }"
    >
      <div class="card-head">
        <UIcon :name="item.icon" class="card-ico" aria-hidden="true" />
        <strong class="card-title">{{ item.title }}</strong>
      </div>

      <ul class="logo-row" :aria-label="`Prior art supporting ${item.title}`">
        <li
          v-for="logo in logos"
          :key="logo.id"
          class="logo-tile"
          :data-supported="item.supported.includes(logo.id) || undefined"
          :title="`${logo.name}: ${item.supported.includes(logo.id) ? 'supported' : 'not supported'}`"
        >
          <img v-if="logo.img" :src="logo.img" :alt="logo.name" width="28" height="28" :class="{ rounded: logo.rounded }">
          <UIcon v-else-if="logo.icon" :name="logo.icon" class="tile-ico" :style="logo.color ? { color: logo.color } : undefined" aria-hidden="true" />
        </li>
      </ul>
    </li>
  </ol>
</template>

<style scoped>
.constraints {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--deck-s-6);
  width: 100%;
  margin-top: var(--deck-s-6);
}

.card {
  display: grid;
  grid-template-rows: 1fr auto;
  gap: var(--deck-s-6);
  min-height: 248px;
  padding: var(--deck-s-7);
}

.card-head {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
}

.card-ico {
  flex: none;
  width: 44px;
  height: 44px;
  color: var(--deck-factory);
}

.card-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 40px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.logo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

.logo-tile {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 1px solid var(--ui-border);
  border-radius: 12px;
  background: var(--ui-bg);
  opacity: 0.2;
  filter: grayscale(1);
}

.logo-tile[data-supported] {
  border-color: var(--ui-border-accented);
  background: color-mix(in oklab, var(--ui-bg-elevated) 80%, var(--ui-bg));
  opacity: 1;
  filter: none;
}

.logo-tile img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.logo-tile img.rounded {
  border-radius: 7px;
}

.tile-ico {
  width: 28px;
  height: 28px;
  color: var(--ui-text-highlighted);
}
</style>
