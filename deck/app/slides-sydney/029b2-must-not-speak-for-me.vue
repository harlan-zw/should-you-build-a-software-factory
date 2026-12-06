<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Dedicated constraint slide: an agent must never speak as the maintainer.
 * Enlarges the exact real AI disclosure blockquote appended to Harlan's PRs.
 */
const principles = [
  { title: 'Bot identity only', sub: 'never @harlan-zw', human: false },
  { title: 'Always disclosed', sub: 'every PR & comment', human: false },
  { title: 'My voice is mine', sub: 'harlanzw.com/blog/ai-in-open-source', human: true },
] as const

defineSlide({
  title: 'Must not speak for me',
  chapter: 'How',
})
</script>

<template>
  <DeckHeading size="md">
    Must not speak for me
  </DeckHeading>

  <div class="policy">
    <figure class="gh deck-rise" aria-label="Enlarged GitHub pull request AI disclosure from harlan-github-agent Bot: AI disclosure: Harlan Agent Kit modified this description. My AI open-source policy.">
      <header class="gh-head">
        <img src="/sources/sydney/harlan-github-agent.png" alt="" width="44" height="44" class="gh-avatar">
        <strong>harlan-github-agent</strong>
        <span class="gh-pill">Bot</span>
        <span class="gh-muted">PR description</span>
      </header>

      <div class="gh-body">
        <blockquote class="disclosure">
          <span class="bot-emoji" aria-hidden="true">🤖</span>
          <span>
            <strong>AI disclosure:</strong>
            <span class="gh-link">Harlan Agent Kit</span>
            modified this description.
            <span class="gh-link">My AI open-source policy</span>.
          </span>
        </blockquote>
      </div>
    </figure>

    <ol class="principles deck-rise" :style="{ '--i': 0.4 }" aria-label="Three disclosure principles: bot identity only, always disclosed on every PR and comment, and my voice is mine">
      <li v-for="item in principles" :key="item.title" class="p-item" :data-human="item.human || undefined">
        <strong class="p-title">{{ item.title }}</strong>
        <code class="p-sub">{{ item.sub }}</code>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.policy {
  display: grid;
  gap: var(--deck-s-8);
  width: 100%;
  margin-top: var(--deck-s-6);
}

/* Enlarged authentic GitHub dark-mode PR card */
.gh {
  width: 100%;
  margin: 0;
  overflow: hidden;
  border: 1px solid #30363d;
  border-radius: 16px;
  background: #0d1117;
  color: #f0f6fc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
}

.gh-head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 28px;
  border-bottom: 1px solid #30363d;
  background: #161b22;
  font-size: 24px;
}

.gh-avatar {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid #30363d;
  object-fit: cover;
}

.gh-pill {
  padding: 2px 12px;
  border: 1px solid #30363d;
  border-radius: 999px;
  color: #8b949e;
  font-size: 18px;
  font-weight: 500;
}

.gh-muted {
  margin-left: auto;
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 20px;
}

.gh-body {
  padding: 44px 48px;
}

.disclosure {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin: 0;
  padding: 8px 0 8px 32px;
  border-left: 6px solid #3d444d;
  color: #9198a1;
  font-size: 42px;
  line-height: 1.4;
}

.disclosure strong {
  color: #f0f6fc;
  font-weight: 650;
}

.bot-emoji {
  flex: none;
  font-size: 44px;
  line-height: 1.3;
}

.gh-link {
  color: #4493f8;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, #4493f8 50%, transparent);
  text-underline-offset: 6px;
}

/* Bottom hairline strip */
.principles {
  display: grid;
  grid-template-columns: 0.9fr 0.9fr 1.2fr;
  gap: var(--deck-s-7);
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border-accented);
}

.p-item {
  display: grid;
  gap: var(--deck-s-2);
}

.p-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.05;
  white-space: nowrap;
}

.p-item[data-human] .p-title {
  color: var(--deck-human);
}

.p-sub {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}
</style>
