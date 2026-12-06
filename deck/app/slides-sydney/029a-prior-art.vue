<script setup lang="ts">
import { defineSlide } from '#imports'

interface Tool {
  name: string
  icon?: string
  color?: string
  img?: string
  imgs?: string[]
  rounded?: boolean
}

const reviewBots: Tool[] = [
  { name: 'CodeRabbit', icon: 'i-simple-icons-coderabbit', color: '#ff570a' },
  { name: 'Greptile', img: '/sources/sydney/greptile.png', rounded: true },
  { name: 'Cursor Bugbot', icon: 'i-simple-icons-cursor' },
  { name: 'GitHub Copilot', icon: 'i-simple-icons-githubcopilot' },
]

const factories: Tool[] = [
  { name: 'Devin', img: '/sources/sydney/devin.svg' },
  { name: 'Warp Oz', icon: 'i-simple-icons-warp', color: '#01a4ff' },
  { name: 'OpenHands', img: '/sources/sydney/openhands.svg', rounded: true },
  { name: 'Claude & Codex', imgs: ['/sources/sydney/claude.svg', '/sources/sydney/codex.svg'] },
]

const groups = [
  { label: 'GitHub review bots', items: reviewBots },
  { label: 'Software factories & agents', items: factories },
]

defineSlide({
  title: 'Prior art',
  chapter: 'How',
})
</script>

<template>
  <DeckHeading size="md">
    Prior art
  </DeckHeading>

  <div class="groups">
    <section
      v-for="(group, gIdx) in groups"
      :key="group.label"
      class="group deck-rise"
      :style="{ '--i': gIdx * 0.4 }"
    >
      <p class="group-label">
        {{ group.label }}
      </p>
      <ul class="cards" :aria-label="group.label">
        <li
          v-for="(tool, tIdx) in group.items"
          :key="tool.name"
          class="card deck-panel deck-rise"
          :style="{ '--i': gIdx * 0.4 + tIdx * 0.12 }"
        >
          <span class="mark" aria-hidden="true">
            <template v-if="tool.imgs">
              <img v-for="src in tool.imgs" :key="src" :src="src" alt="" width="36" height="36" class="dual-img">
            </template>
            <img v-else-if="tool.img" :src="tool.img" alt="" width="48" height="48" class="brand-img" :class="{ rounded: tool.rounded }">
            <UIcon v-else-if="tool.icon" :name="tool.icon" class="brand-ico" :style="tool.color ? { color: tool.color } : undefined" />
          </span>
          <strong class="name">{{ tool.name }}</strong>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.groups {
  display: grid;
  gap: var(--deck-s-7);
  width: 100%;
  margin-top: var(--deck-s-6);
}

.group {
  display: grid;
  gap: var(--deck-s-4);
}

.group-label {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--deck-s-4);
}

.card {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  min-height: 132px;
  padding: var(--deck-s-5) var(--deck-s-6);
}

.mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: none;
  min-width: 48px;
}

.brand-ico {
  width: 48px;
  height: 48px;
  color: var(--ui-text-highlighted);
}

.brand-img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.brand-img.rounded {
  border-radius: 12px;
}

.dual-img {
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 32px;
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}
</style>
