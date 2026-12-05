<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/**
 * Show, don't tell: five visual blocks for the five factory jobs.
 * Click 0: 4 of 5 are already covered by frontier vendor logos; only "Watch to merge" is Harlan's solo amber block.
 * Click 1: GitHub + Claude stamp over the 5th block — "+23 days" ("My moat lasted 3 weeks.").
 */
interface Logo {
  name: string
  img?: string
  icon?: string
  color?: string
}

interface JobBlock {
  part: string
  logos: Logo[]
  moat?: boolean
}

const codex: Logo = { name: 'Codex', img: '/sources/sydney/codex.svg' }
const copilot: Logo = { name: 'Copilot', icon: 'i-simple-icons-githubcopilot' }
const claude: Logo = { name: 'Claude', img: '/sources/sydney/claude.svg' }
const coderabbit: Logo = { name: 'CodeRabbit', icon: 'i-simple-icons-coderabbit', color: '#ff570a' }
const jules: Logo = { name: 'Jules', icon: 'i-simple-icons-googlegemini' }
const github: Logo = { name: 'GitHub Agent Merge', icon: 'i-simple-icons-github' }

const blocks: JobBlock[] = [
  { part: 'Issue → PR', logos: [codex, copilot, claude] },
  { part: 'Review', logos: [coderabbit, copilot, codex, claude] },
  { part: 'Fix CI', logos: [claude, copilot, coderabbit] },
  { part: 'Schedules', logos: [jules, codex, claude] },
  { part: 'Watch to merge', logos: [github, claude], moat: true },
]

defineSlide({
  title: 'My moat lasted 3 weeks.',
  chapter: 'What went wrong',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    <template v-if="click >= 1">
      My moat lasted <em>3 weeks.</em>
    </template>
    <template v-else>
      Competing with the frontier
    </template>
  </DeckHeading>

  <ol class="blocks" aria-label="Five jobs of the software factory: four already shipped by CodeRabbit, Codex, Copilot, Claude, and Jules; Watch to merge was caught by GitHub and Claude 23 days later.">
    <li
      v-for="(block, index) in blocks"
      :key="block.part"
      class="block deck-panel deck-rise"
      :data-moat="block.moat || undefined"
      :data-caught="(block.moat && click >= 1) || undefined"
      :style="{ '--i': index * 0.25 }"
    >
      <strong class="part">{{ block.part }}</strong>

      <div class="owners">
        <template v-if="!block.moat || click >= 1">
          <div class="logos" :class="{ 'deck-rise': block.moat }" :data-count="block.logos.length">
            <span v-for="logo in block.logos" :key="logo.name" class="logo-box" :title="logo.name">
              <img v-if="logo.img" :src="logo.img" :alt="logo.name" width="44" height="44">
              <UIcon v-else-if="logo.icon" :name="logo.icon" class="logo-ico" :style="logo.color ? { color: logo.color } : undefined" aria-hidden="true" />
            </span>
          </div>
          <span v-if="block.moat" class="stamp deck-rise">
            +23 days
          </span>
        </template>

        <div v-else class="solo">
          <img src="/sources/sydney/harlan-github-agent.png" alt="Harlan Agent" width="88" height="88" class="solo-avatar">
        </div>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.blocks {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--deck-s-5);
  margin-top: var(--deck-s-6);
}

.block {
  display: grid;
  grid-template-rows: auto 1fr;
  justify-items: center;
  gap: var(--deck-s-6);
  min-height: 440px;
  padding: var(--deck-s-6) var(--deck-s-4);
  text-align: center;
  transition: border-color 0.3s ease, background-color 0.3s ease;
}

.block:not([data-moat]) {
  opacity: 0.72;
}

.block[data-moat] {
  border-color: var(--deck-human);
  background: color-mix(in oklab, var(--deck-human) 10%, var(--ui-bg-elevated));
}

.block[data-caught] {
  border-color: var(--deck-fail);
  background: color-mix(in oklab, var(--deck-fail) 10%, var(--ui-bg-elevated));
}

.part {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: var(--wght-title);
  line-height: 1.1;
  text-wrap: balance;
}

.block[data-moat]:not([data-caught]) .part {
  color: var(--deck-human);
}

.owners {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: var(--deck-s-5);
  width: 100%;
  padding-top: var(--deck-s-4);
  border-top: 1px solid var(--ui-border);
}

.logos {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--deck-s-4);
}

.logos[data-count='4'] {
  display: grid;
  grid-template-columns: repeat(2, 68px);
}

.logo-box {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 14px;
  background: var(--ui-bg);
}

.logo-box img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.logo-ico {
  width: 40px;
  height: 40px;
  color: var(--ui-text-highlighted);
}

.solo-avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 4px var(--deck-human);
}

.stamp {
  padding: 8px 18px;
  border: 2px solid var(--deck-fail);
  border-radius: var(--deck-radius-chip);
  background: color-mix(in oklab, var(--deck-fail) 18%, var(--ui-bg));
  color: var(--deck-fail);
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 700;
  white-space: nowrap;
}
</style>
