<script setup lang="ts">
import { computed } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import { highlightLines } from '~/utils/highlightLines'

/**
 * Direct desktop callback to 011aa-my-day.vue ("What does my day look like?"):
 * Same OS bar, same Agents chat window (down from 20 spinning threads to 2 calm ones),
 * and the exact same native OS notification cards — no extra status pills, no colored
 * alert borders, no invented UI chrome.
 * Click 0: 2 calm notifications on the right half.
 * Click 1: 5 native Harlan Agent OS notifications slide in below them.
 */
const click = useDeckClickCount()
const showAlerts = computed(() => click.value >= 1)

const activeThreads = [
  { title: 'Stream SSR head entries', repo: 'unhead', active: true },
  { title: 'Svelte 5 adapter tests', repo: 'unhead', active: false },
]

const factoryAlerts = [
  { body: 'Worker crashed · OOM on nuxt-seo', time: 'now' },
  { body: 'Rate limit hit · 6 PRs paused', time: '1m' },
  { body: 'Repair loop stuck · unhead #1172', time: '3m' },
  { body: 'Conflict loop · gscdump #1548', time: '6m' },
  { body: 'Relay disconnected · 19 queued', time: '9m' },
]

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

  <div
    class="desktop deck-panel deck-rise"
    role="img"
    :aria-label="showAlerts
      ? 'Callback to the earlier desktop: compact Agents window on the left with 2 calm threads instead of 20, while 5 native OS notifications from Harlan Agent stack down the right half and the bell badge turns red.'
      : 'Callback to the earlier desktop: compact Agents window on the left with 2 calm threads instead of 20, and only 2 quiet native OS notifications on the right half.'"
  >
    <header class="os-bar" aria-hidden="true">
      <div class="os-left">
        <span class="ws active" />
        <span class="ws" />
        <span class="ws" />
      </div>
      <span class="os-clock">Thu 14:20</span>
      <div class="os-right">
        <UIcon name="i-lucide-wifi" class="os-ico" />
        <UIcon name="i-lucide-volume-2" class="os-ico" />
        <span class="bell" :data-hot="showAlerts || undefined">
          <UIcon name="i-lucide-bell" class="os-ico" />
          <span v-if="showAlerts" class="badge">5</span>
        </span>
      </div>
    </header>

    <div class="wallpaper" aria-hidden="true">
      <!-- Left half: compact Agents chat window (exact Slide 5 UI, calm with 2 threads) -->
      <div class="agent-app">
        <div class="app-chrome">
          <span class="lights">
            <span class="dot" /><span class="dot" /><span class="dot" />
          </span>
          <span class="app-title">
            <UIcon name="i-lucide-panel-left" class="chrome-ico" />
            <span>Agents</span>
          </span>
          <span />
        </div>

        <div class="app-body">
          <aside class="sidebar">
            <div class="side-head">
              <span class="side-label">Threads</span>
              <span class="side-count">2</span>
            </div>
            <ul class="thread-list">
              <li
                v-for="thread in activeThreads"
                :key="thread.title"
                class="thread"
                :class="{ active: thread.active }"
              >
                <span class="calm-dot" :class="{ active: thread.active }" />
                <span class="thread-title">{{ thread.title }}</span>
                <span class="thread-repo">{{ thread.repo }}</span>
              </li>
            </ul>
          </aside>

          <section class="chat">
            <header class="chat-head">
              <div class="chat-meta">
                <span class="chat-name">Stream SSR head entries</span>
                <span class="branch-pill">
                  <UIcon name="i-lucide-git-branch" class="branch-ico" />
                  unjs/unhead
                </span>
              </div>
            </header>

            <div class="chat-stream">
              <div class="user-msg">
                ship streaming SSR head entries for Vue and React
              </div>

              <div class="agent-turn">
                <div class="tool-list">
                  <p class="tool-row">
                    <UIcon name="i-lucide-pencil" class="step-ico" />
                    <span class="tool-verb">Edited</span>
                    <span class="path">src/server/stream.ts</span>
                    <span class="diff-stat"><span class="add">+14</span> <span class="del">-3</span></span>
                  </p>
                </div>

                <pre class="snippet"><code v-for="(line, idx) in diffPreview" :key="idx" class="snip-line"><span class="plus">+</span><span v-html="line" /></code></pre>

                <div class="tool-list">
                  <p class="tool-row">
                    <UIcon name="i-lucide-terminal" class="step-ico" />
                    <span class="tool-verb">Ran</span>
                    <span class="cmd">pnpm test &amp;&amp; gh pr create</span>
                    <span class="pass-pill">✓ 42 passed</span>
                  </p>
                </div>
              </div>
            </div>

            <div class="composer">
              <p class="composer-text">
                <span>next: add Svelte 5 adapter tests</span>
                <span class="cursor" />
              </p>
              <div class="composer-bar">
                <span class="model-chip">Opus · High</span>
                <span class="send-btn">
                  <UIcon name="i-lucide-arrow-up" class="send-ico" />
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <!-- Right half: exact Slide 5 native OS notifications (2 calm -> +5 from Harlan Agent) -->
      <div class="notif-stack">
        <article class="notif deck-rise" :style="{ '--i': 0.5 }">
          <span class="app-icon avatar-icon">
            <img src="/sources/sydney/harlan-github-agent.png" alt="" width="44" height="44">
          </span>
          <div class="notif-body">
            <div class="notif-head">
              <strong class="notif-title">Harlan Agent</strong>
              <span class="notif-time">08:45</span>
            </div>
            <p class="notif-text">
              4 PRs ready to merge · CI green
            </p>
          </div>
        </article>

        <article class="notif deck-rise" :style="{ '--i': 1 }">
          <span class="app-icon" style="background: #5865f2">
            <UIcon name="i-simple-icons-discord" class="app-svg" />
          </span>
          <div class="notif-body">
            <div class="notif-head">
              <strong class="notif-title">Discord</strong>
              <span class="notif-time">09:10</span>
            </div>
            <p class="notif-text">
              2 unread messages
            </p>
          </div>
        </article>

        <article
          v-for="(alert, idx) in factoryAlerts"
          :key="alert.body"
          class="notif factory-alert"
          :data-in="showAlerts || undefined"
          :style="{ transitionDelay: showAlerts ? `${idx * 75}ms` : '0ms' }"
        >
          <span class="app-icon avatar-icon">
            <img src="/sources/sydney/harlan-github-agent.png" alt="" width="44" height="44">
          </span>
          <div class="notif-body">
            <div class="notif-head">
              <strong class="notif-title">Harlan Agent</strong>
              <span class="notif-time">{{ alert.time }}</span>
            </div>
            <p class="notif-text">
              {{ alert.body }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Exact OS desktop frame from 011aa-my-day.vue */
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

.bell {
  position: relative;
  display: inline-flex;
  align-items: center;
  color: #8c95a6;
}

.bell[data-hot] {
  color: #f3f4f6;
}

.badge {
  position: absolute;
  top: -7px;
  right: -11px;
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 19px;
  padding: 0 5px;
  border-radius: 999px;
  background: #e5484d;
  color: #fff;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}

/* Split wallpaper: compact Agents window on left, native OS notifications on right */
.wallpaper {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 28px;
  min-height: 0;
  padding: 22px 26px;
  background:
    radial-gradient(ellipse at 20% 80%, rgb(88 64 168 / 0.14), transparent 55%),
    radial-gradient(ellipse at 85% 20%, rgb(30 41 59 / 0.35), transparent 50%),
    #0b0d13;
}

/* Compact Agents chat window — exact Slide 5 chrome */
.agent-app {
  display: grid;
  grid-template-rows: 40px minmax(0, 1fr);
  min-width: 0;
  height: 100%;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.11);
  border-radius: 12px;
  background: #0f1117;
  box-shadow: 0 28px 64px rgb(0 0 0 / 0.6);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', sans-serif;
}

.app-chrome {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 0 16px;
  border-bottom: 1px solid #1d212d;
  background: #141720;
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

.app-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 600;
}

.chrome-ico {
  width: 15px;
  height: 15px;
  color: #6b7280;
}

.app-body {
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  min-height: 0;
}

.sidebar {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  min-height: 0;
  border-right: 1px solid #1d212d;
  background: #11141c;
}

.side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px 8px;
  border-bottom: 1px solid #1a1e29;
}

.side-label {
  color: #9ca3af;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.side-count {
  color: #6b7280;
  font-family: var(--font-mono);
  font-size: 11px;
}

.thread-list {
  display: grid;
  align-content: start;
  gap: 4px;
  padding: 8px;
}

.thread {
  display: grid;
  grid-template-columns: 10px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 9px;
  border-radius: 6px;
  color: #94a3b8;
  font-size: 12.5px;
}

.thread.active {
  background: #1c2030;
  color: #f3f4f6;
  font-weight: 600;
}

.calm-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #475569;
}

.calm-dot.active {
  background: var(--deck-human);
}

.thread-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.thread-repo {
  color: #5b6478;
  font-family: var(--font-mono);
  font-size: 11px;
}

.thread.active .thread-repo {
  color: #94a3b8;
}

.chat {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  min-width: 0;
  min-height: 0;
  background: #0d0f15;
}

.chat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 18px;
  border-bottom: 1px solid #1b1f2b;
}

.chat-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.chat-name {
  overflow: hidden;
  color: #f3f4f6;
  font-size: 14.5px;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.branch-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  padding: 2px 8px;
  border: 1px solid #242938;
  border-radius: 6px;
  background: #141822;
  color: #8b95a8;
  font-family: var(--font-mono);
  font-size: 11.5px;
}

.branch-ico {
  width: 12px;
  height: 12px;
}

.chat-stream {
  display: grid;
  align-content: start;
  gap: 16px;
  padding: 18px 20px;
}

.user-msg {
  justify-self: end;
  max-width: 88%;
  padding: 10px 14px;
  border: 1px solid #282e3f;
  border-radius: 12px;
  background: #181c28;
  color: #f3f4f6;
  font-size: 15px;
  line-height: 1.4;
}

.agent-turn {
  display: grid;
  gap: 12px;
}

.tool-list {
  display: grid;
  gap: 8px;
}

.tool-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  color: #cbd5e1;
  font-family: var(--font-mono);
  font-size: 13px;
}

.step-ico {
  flex: none;
  width: 14px;
  height: 14px;
  color: #6b7280;
}

.tool-verb {
  color: #94a3b8;
}

.path {
  overflow: hidden;
  color: #7aa2f7;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cmd {
  overflow: hidden;
  color: #9ece6a;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.diff-stat {
  flex: none;
  margin-left: auto;
  font-size: 12px;
}

.add {
  color: #34d399;
}

.del {
  color: #f87171;
}

.pass-pill {
  flex: none;
  margin-left: auto;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgb(52 211 153 / 0.14);
  color: #73daca;
  font-size: 11.5px;
}

.snippet {
  display: grid;
  gap: 3px;
  margin: 0;
  padding: 12px 14px;
  overflow: hidden;
  border: 1px solid #222736;
  border-left: 2px solid var(--deck-factory);
  border-radius: 8px;
  background: #12151e;
  font-family: var(--font-mono);
  font-size: 13.5px;
  line-height: 1.45;
}

.snip-line {
  display: flex;
  gap: 10px;
  white-space: pre;
}

.plus {
  color: #73daca;
  user-select: none;
}

.composer {
  display: grid;
  gap: 10px;
  margin: 0 18px 18px;
  padding: 11px 14px;
  border: 1px solid #262c3d;
  border-radius: 12px;
  background: #131620;
}

.composer-text {
  color: #e5e7eb;
  font-size: 14.5px;
  line-height: 1.4;
}

.composer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.model-chip {
  padding: 3px 9px;
  border: 1px solid #262c3d;
  border-radius: 6px;
  color: #8b95a8;
  font-family: var(--font-mono);
  font-size: 12px;
}

.send-btn {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: var(--deck-human);
  color: #0b0d13;
}

.send-ico {
  width: 15px;
  height: 15px;
}

.cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  margin-left: 3px;
  vertical-align: -3px;
  background: var(--deck-human);
  animation: blink 1s steps(2) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

/* Right half: exact Slide 5 native OS notifications (neutral glass, no colored borders or titles) */
.notif-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  align-content: start;
}

.notif {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  align-items: center;
  gap: 14px;
  padding: 13px 16px;
  border: 1px solid rgb(255 255 255 / 0.14);
  border-top-color: rgb(255 255 255 / 0.24);
  border-radius: 14px;
  background: rgb(32 35 44 / 0.96);
  box-shadow: 0 14px 36px rgb(0 0 0 / 0.58), 0 1px 0 rgb(255 255 255 / 0.06) inset;
  backdrop-filter: blur(20px);
}

.factory-alert {
  opacity: 0;
  transform: translate3d(52px, -4px, 0) scale(0.96);
  pointer-events: none;
  transition: opacity 0.2s cubic-bezier(0.2, 0.9, 0.2, 1), transform 0.24s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.factory-alert[data-in] {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.app-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  overflow: hidden;
  border-radius: 10px;
  color: #fff;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.35);
}

.avatar-icon img {
  width: 100%;
  height: 100%;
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
  font-size: 16.5px;
  font-weight: 650;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notif-time {
  flex: none;
  color: #8b93a5;
  font-size: 13px;
}

.notif-text {
  overflow: hidden;
  color: #b4bccb;
  font-size: 15px;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .factory-alert {
    transition: none;
  }

  .cursor {
    animation: none;
  }
}
</style>
