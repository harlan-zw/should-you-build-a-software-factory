<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Show, don't tell: three visual progression cards.
 * 1. Nail the basics (AGENTS.md, Skills, Lint, typecheck)
 * 2. Use what ships (/pr · @pulld, Automations, GitHub Actions)
 * 3. Offload the boring work (Prompt -> Skill -> Automation)
 */
const basics = [
  { label: 'AGENTS.md', icon: 'i-lucide-file-text' },
  { label: 'Skills', icon: 'i-lucide-book-open' },
  { label: 'Lint, typecheck', icon: 'i-lucide-shield-check' },
]

const primitives = [
  { label: '/pr · @pulld', img: '/sources/sydney/claude.svg' },
  { label: 'Automations', icon: 'i-lucide-clock' },
  { label: 'Actions', icon: 'i-simple-icons-githubactions' },
]

const ladder = [
  { label: 'Prompt', owner: 'human' as const },
  { label: 'Skill', owner: 'neutral' as const },
  { label: 'Automation', owner: 'factory' as const },
]

defineSlide({
  title: 'How I\'d start',
  chapter: 'What next?',
})
</script>

<template>
  <DeckHeading size="md">
    How I'd start
  </DeckHeading>
  <ol class="verdicts">
    <!-- 1. Nail the basics -->
    <li class="verdict deck-panel deck-rise" :style="{ '--i': 0 }">
      <span class="steps" aria-hidden="true">
        <span v-for="n in 3" :key="n" class="step" :data-on="n <= 1 || undefined" />
      </span>
      <strong class="deck-card-title">Nail the basics</strong>
      <div class="viz pills" aria-label="AGENTS.md, Skills, Lint and typecheck">
        <span v-for="item in basics" :key="item.label" class="pill">
          <UIcon :name="item.icon" class="pill-ico human-ico" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </span>
      </div>
    </li>

    <!-- 2. Leverage existing primitives -->
    <li class="verdict deck-panel deck-rise" :style="{ '--i': 1 }">
      <span class="steps" aria-hidden="true">
        <span v-for="n in 3" :key="n" class="step" :data-on="n <= 2 || undefined" />
      </span>
      <strong class="deck-card-title">Leverage existing primitives</strong>
      <div class="viz pills" aria-label="/pr and @pulld, Automations, GitHub Actions">
        <span v-for="item in primitives" :key="item.label" class="pill">
          <img v-if="item.img" :src="item.img" alt="" width="26" height="26" class="pill-img">
          <UIcon v-else-if="item.icon" :name="item.icon" class="pill-ico" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </span>
      </div>
    </li>

    <!-- 3. Offload the boring work -->
    <li class="verdict deck-panel deck-rise" :style="{ '--i': 2 }">
      <span class="steps" aria-hidden="true">
        <span v-for="n in 3" :key="n" class="step" :data-on="n <= 3 || undefined" />
      </span>
      <strong class="deck-card-title">Offload the boring work</strong>
      <div class="viz ladder" aria-label="Prompt to Skill to Automation">
        <template v-for="(item, idx) in ladder" :key="item.label">
          <span v-if="idx" class="lad-arrow" aria-hidden="true">↓</span>
          <span class="lad-node" :data-owner="item.owner">
            <DeckOwnerMark :owner="item.owner" :size="20" />
            <span>{{ item.label }}</span>
          </span>
        </template>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.verdicts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--deck-s-6);
  margin-top: var(--deck-s-4);
}

.verdict {
  display: grid;
  grid-template-rows: auto auto 1fr;
  gap: var(--deck-s-5);
  min-height: 500px;
  padding: var(--deck-s-7) var(--deck-s-6);
}

/* Order drawn in ink cells: one cell per verdict, filled up to this one. */
.steps {
  display: flex;
  gap: var(--deck-s-1);
}

.step {
  width: 26px;
  height: 26px;
  box-shadow: inset 0 0 0 2px var(--ui-border-accented);
}

.step[data-on] {
  background: var(--ui-text-highlighted);
  box-shadow: none;
}

.verdict .deck-card-title {
  font-size: var(--deck-fs-card);
  line-height: 1.05;
}

.viz {
  display: grid;
  align-content: center;
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

.pills {
  gap: var(--deck-s-3);
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border: 1px solid var(--ui-border-accented);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 600;
}

.pill-img,
.pill-ico {
  flex: none;
  width: 26px;
  height: 26px;
  color: var(--deck-factory);
}

.human-ico {
  color: var(--deck-human);
}

/* Card 3: Prompt -> Skill -> Cron ladder */
.ladder {
  justify-items: stretch;
  gap: 8px;
}

.lad-node {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 18px;
  border: 1px solid var(--ui-border-accented);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 600;
}

.lad-node[data-owner='human'] {
  border-color: color-mix(in oklab, var(--deck-human) 55%, var(--ui-border));
  color: var(--deck-human);
}

.lad-node[data-owner='factory'] {
  border-color: color-mix(in oklab, var(--deck-factory) 55%, var(--ui-border));
  color: var(--deck-factory);
}

.lad-arrow {
  justify-self: center;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 22px;
  line-height: 1;
}
</style>
