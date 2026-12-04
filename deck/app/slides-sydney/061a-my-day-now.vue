<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import { highlightLines } from '~/utils/highlightLines'

const click = useDeckClickCount()

/**
 * Exact desktop mirror of 011aa-my-day.vue: one Ghostty + Claude CLI window, now completely clear,
 * Harlan Agent quietly running in the top OS bar, just two compact native notifications —
 * until Click 1 slides in one Action required notification from the factory itself.
 */
const diffPreview = highlightLines([
  'export function renderSSRHead(head: Unhead) {',
  '  return renderToStream(head.resolveTags())',
  '}',
].join('\n'), 'ts')

defineSlide({
  title: 'What does my day look like now?',
  chapter: 'What next?',
  clicks: 1,
})
</script>

<template>
  <DeckHeading size="md">
    What does my day look like now?
  </DeckHeading>

  <div class="desktop deck-panel deck-rise" role="img" aria-label="The exact same desktop with one unobstructed Ghostty Claude CLI window while Harlan Agent quietly handles background work in the top bar. Only two native notifications sit in the top-right corner, until Click 1 slides in one Action required notification from Harlan Agent.">
    <header class="os-bar" aria-hidden="true">
      <div class="os-left">
        <span class="ws active" />
        <span class="ws" />
        <span class="ws" />
      </div>
      <span class="os-clock">Thu 14:20</span>
      <div class="os-right">
        <span class="tray-pill">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="18" height="18" class="tray-avatar">
          <span class="green-dot" />
          <span>3 · 9 handled</span>
        </span>
        <UIcon name="i-lucide-wifi" class="os-ico" />
        <span class="bell">
          <UIcon name="i-lucide-bell" class="os-ico" />
          <span class="badge" :data-alert="click >= 1 || undefined">{{ click >= 1 ? 3 : 2 }}</span>
        </span>
      </div>
    </header>

    <div class="wallpaper" aria-hidden="true">
      <div class="term">
        <div class="term-chrome">
          <span class="lights">
            <span class="dot" /><span class="dot" /><span class="dot" />
          </span>
          <div class="term-tabs">
            <span class="tab active">~/pkg/unhead · claude</span>
            <span class="tab">~/sites/gscdump.com</span>
            <span class="tab">~/pkg/mdream</span>
          </div>
        </div>
        <div class="term-body">
          <p class="prompt-row">
            <span class="chevron">❯</span>
            <span>ship streaming SSR head entries for Vue and React</span>
          </p>
          <p class="agent-step">
            <span class="bullet">●</span> Edit <span class="path">packages/unhead/src/server/stream.ts</span>
          </p>
          <pre class="snippet"><code v-for="(line, idx) in diffPreview" :key="idx" class="snip-line"><span class="plus">+</span><span v-html="line" /></code></pre>
          <p class="agent-step">
            <span class="bullet">●</span> Bash <span class="cmd">pnpm test &amp;&amp; gh pr create</span>
          </p>
          <p class="agent-out">
            ✓ 42 passed · opened unjs/unhead#1172 (CI + conflicts handed to factory)
          </p>
          <p class="prompt-row next">
            <span class="chevron">❯</span>
            <span>next: add Svelte 5 adapter tests</span>
            <span class="cursor" />
          </p>
        </div>
      </div>

      <div class="notif-stack">
        <article class="notif deck-fade" :style="{ '--i': 1 }">
          <span class="app-icon avatar-icon">
            <img src="/sources/sydney/harlan-github-agent.png" alt="" width="42" height="42">
          </span>
          <div class="notif-body">
            <div class="notif-head">
              <strong class="notif-title">Harlan Agent · 4 PRs ready</strong>
              <span class="notif-time">08:45</span>
            </div>
            <p class="notif-text">
              CI green · conflicts cleared · sites checked
            </p>
          </div>
        </article>

        <article class="notif deck-fade" :style="{ '--i': 2 }">
          <span class="app-icon" style="background: #5865f2">
            <UIcon name="i-simple-icons-discord" class="app-svg" />
          </span>
          <div class="notif-body">
            <div class="notif-head">
              <strong class="notif-title">Discord &amp; Mail · 2 unread</strong>
              <span class="notif-time">09:10</span>
            </div>
            <p class="notif-text">
              User questions · still answered by a human
            </p>
          </div>
        </article>

        <article class="notif factory-alert" :data-on="click >= 1 || undefined" :aria-hidden="click < 1 || undefined">
          <span class="app-icon" style="background: #d97706">
            <UIcon name="i-lucide-triangle-alert" class="app-svg" />
          </span>
          <div class="notif-body">
            <div class="notif-head">
              <strong class="notif-title alert-title">Harlan Agent · Action required</strong>
              <span class="notif-time">now</span>
            </div>
            <p class="notif-text">
              Worker exited with code 1 · fixing the factory
            </p>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.desktop {
  display: grid;
  grid-template-rows: 36px minmax(0, 1fr);
  width: 100%;
  height: 736px;
  margin-top: var(--deck-s-4);
  overflow: hidden;
  border-color: var(--ui-border-accented);
  background: #090b10;
}

.os-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 18px;
  border-bottom: 1px solid rgb(255 255 255 / 0.08);
  background: rgb(14 16 22 / 0.96);
  color: #a6aebf;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', sans-serif;
  font-size: 14px;
}

.os-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ws {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #363c4c;
}

.ws.active {
  width: 20px;
  background: #cbd5e1;
}

.os-clock {
  color: #e5e7eb;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.os-right {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 14px;
}

.os-ico {
  width: 16px;
  height: 16px;
}

.tray-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 24px;
  padding: 0 9px 0 4px;
  border: 1px solid color-mix(in oklab, var(--deck-factory) 55%, transparent);
  border-radius: 6px;
  background: color-mix(in oklab, var(--deck-factory) 18%, #141720);
  color: #e5e7eb;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
}

.tray-avatar {
  width: 17px;
  height: 17px;
  border-radius: 50%;
  object-fit: cover;
}

.green-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34d399;
}

.bell {
  position: relative;
  display: inline-flex;
  align-items: center;
  color: #a6aebf;
}

.badge {
  position: absolute;
  top: -7px;
  right: -10px;
  display: grid;
  place-items: center;
  min-width: 19px;
  height: 19px;
  padding: 0 5px;
  border-radius: 999px;
  background: #2f3545;
  color: #e5e7eb;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.badge[data-alert] {
  background: var(--deck-human);
  color: var(--ui-bg);
}

.wallpaper {
  position: relative;
  min-height: 0;
  padding: 28px 34px;
  background:
    radial-gradient(ellipse at 20% 80%, rgb(88 64 168 / 0.14), transparent 55%),
    radial-gradient(ellipse at 85% 20%, rgb(30 41 59 / 0.35), transparent 50%),
    #0b0d13;
}

.term {
  width: 1080px;
  height: 100%;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.11);
  border-radius: 12px;
  background: #101219;
  box-shadow: 0 28px 64px rgb(0 0 0 / 0.6);
}

.term-chrome {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 42px;
  padding: 0 16px;
  border-bottom: 1px solid #1e222e;
  background: #151822;
}

.lights {
  display: inline-flex;
  gap: 7px;
}

.dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #303647;
}

.term-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 100%;
  font-family: var(--font-mono);
  font-size: 14px;
}

.tab {
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 14px;
  color: #6b7280;
}

.tab.active {
  border-bottom: 2px solid var(--deck-factory);
  color: #e5e7eb;
}

.term-body {
  display: grid;
  align-content: start;
  gap: 18px;
  padding: 26px 30px;
  font-family: var(--font-mono);
  font-size: 19px;
  line-height: 1.45;
}

.prompt-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 13px 16px;
  border-radius: 8px;
  background: #171b26;
  color: #f3f4f6;
}

.prompt-row.next {
  margin-top: 8px;
}

.chevron {
  color: var(--deck-human);
  font-weight: 700;
}

.agent-step {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding-left: 8px;
  color: #c5cddc;
}

.bullet {
  color: var(--deck-factory);
}

.path {
  color: #7aa2f7;
}

.cmd {
  color: #9ece6a;
}

.agent-out {
  padding-left: 30px;
  color: #73daca;
  font-size: 17px;
}

.snippet {
  display: grid;
  gap: 4px;
  margin: 0 0 0 28px;
  padding: 12px 16px;
  border-left: 2px solid #2e3447;
  background: #131620;
  font-size: 17px;
  line-height: 1.45;
}

.snip-line {
  display: flex;
  gap: 12px;
  white-space: pre;
}

.plus {
  color: #73daca;
  user-select: none;
}

.cursor {
  display: inline-block;
  width: 10px;
  height: 20px;
  margin-left: 2px;
  vertical-align: -3px;
  background: var(--deck-human);
  animation: blink 1s steps(2) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.notif-stack {
  position: absolute;
  top: 20px;
  right: 22px;
  display: grid;
  gap: 12px;
  width: 420px;
}

.notif {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  align-items: center;
  gap: 13px;
  padding: 13px 16px;
  border: 1px solid rgb(255 255 255 / 0.14);
  border-top-color: rgb(255 255 255 / 0.24);
  border-radius: 14px;
  background: rgb(32 35 44 / 0.94);
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.52), 0 1px 0 rgb(255 255 255 / 0.06) inset;
  backdrop-filter: blur(20px);
}

.app-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  color: #fff;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.35);
}

.avatar-icon {
  overflow: hidden;
  padding: 0;
  background: transparent;
}

.avatar-icon img {
  width: 42px;
  height: 42px;
  object-fit: cover;
}

.app-svg {
  width: 22px;
  height: 22px;
}

.notif-body {
  display: grid;
  gap: 3px;
  min-width: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', sans-serif;
}

.notif-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.notif-title {
  overflow: hidden;
  color: #f3f4f6;
  font-size: 16px;
  font-weight: 650;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.alert-title {
  color: var(--deck-human);
}

.notif-time {
  flex: none;
  color: #8b93a5;
  font-size: 13px;
}

.notif-text {
  overflow: hidden;
  color: #b4bccb;
  font-size: 14px;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.factory-alert {
  border-color: color-mix(in oklab, var(--deck-human) 55%, rgb(255 255 255 / 0.14));
  opacity: 0;
  transform: translate3d(52px, 0, 0) scale(0.97);
  transition: opacity 0.24s cubic-bezier(0.2, 0.9, 0.2, 1), transform 0.26s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.factory-alert[data-on] {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

@media (prefers-reduced-motion: reduce) {
  .factory-alert,
  .badge {
    transition: none;
  }

  .cursor {
    animation: none;
  }
}
</style>
