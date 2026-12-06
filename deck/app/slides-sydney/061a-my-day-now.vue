<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import { highlightLines } from '~/utils/highlightLines'

const click = useDeckClickCount()

/**
 * Exact desktop mirror of 011aa-my-day.vue: the same modern agentic chat workspace,
 * now down to 2 calm threads instead of 20 spinning fires, while Harlan Agent quietly
 * handles background work in the top bar — until Click 1 slides in one Action required alert.
 */
const activeThreads = [
  { title: 'Stream SSR head entries', repo: 'unhead', active: true },
  { title: 'Svelte 5 adapter tests', repo: 'unhead', active: false },
]

const factoryHandled = [
  { title: 'Fix i18n sitemap 404s', repo: 'nuxt-seo' },
  { title: 'Rebase #1104 lockfile', repo: 'unhead' },
  { title: 'Vite 8.1 Renovate batch', repo: 'nuxt-seo' },
  { title: 'Flaky Node 22 timeout', repo: 'nuxt-seo' },
]

const factoryAlerts = [
  {
    icon: 'i-lucide-triangle-alert',
    bg: '#dc2626',
    title: 'Harlan Agent · Worker crashed',
    text: 'Exit 137 (OOM) · nuxt-seo',
    time: 'now',
    severity: 'fail' as const,
  },
  {
    icon: 'i-lucide-gauge',
    bg: '#d97706',
    title: 'Harlan Agent · Rate limit hit',
    text: 'Claude limit · 6 PRs paused',
    time: '1m',
    severity: 'warn' as const,
  },
  {
    icon: 'i-lucide-repeat',
    bg: '#d97706',
    title: 'Harlan Agent · Repair loop stuck',
    text: 'unhead#1172 · 3× failed',
    time: '3m',
    severity: 'warn' as const,
  },
  {
    icon: 'i-lucide-git-merge',
    bg: '#d97706',
    title: 'Harlan Agent · Conflict loop',
    text: 'gscdump#1548 · lockfile 3×',
    time: '6m',
    severity: 'warn' as const,
  },
  {
    icon: 'i-lucide-server-off',
    bg: '#dc2626',
    title: 'Harlan Agent · Relay disconnected',
    text: '19 queued · WS offline',
    time: '9m',
    severity: 'fail' as const,
  },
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

  <div class="desktop deck-panel deck-rise" role="img" aria-label="The exact same desktop agentic chat workspace from earlier, now calm with only two focused threads while Harlan Agent quietly handles background work in the top bar. Only two native notifications sit in the top-right corner, until Click 1 cascades five factory issue alerts from Harlan Agent.">
    <header class="os-bar" aria-hidden="true">
      <div class="os-left">
        <span class="ws active" />
        <span class="ws" />
        <span class="ws" />
      </div>
      <span class="os-clock">Thu 14:20</span>
      <div class="os-right">
        <span class="tray-pill" :data-alert="click >= 1 || undefined">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="18" height="18" class="tray-avatar">
          <span :class="click >= 1 ? 'amber-dot' : 'green-dot'" />
          <span>{{ click >= 1 ? '5 factory issues' : '3 · 9 handled' }}</span>
        </span>
        <UIcon name="i-lucide-wifi" class="os-ico" />
        <span class="bell">
          <UIcon name="i-lucide-bell" class="os-ico" />
          <span class="badge" :data-alert="click >= 1 || undefined">{{ click >= 1 ? 7 : 2 }}</span>
        </span>
      </div>
    </header>

    <div class="wallpaper" aria-hidden="true">
      <div class="agent-app">
        <div class="app-chrome">
          <span class="lights">
            <span class="dot" /><span class="dot" /><span class="dot" />
          </span>
          <span class="app-title">
            <UIcon name="i-lucide-panel-left" class="chrome-ico" />
            <span>Agents</span>
          </span>
          <div class="app-status">
            <span class="status-pill calm">
              <span class="green-dot" />
              2 active
            </span>
          </div>
        </div>

        <div class="app-body">
          <aside class="sidebar">
            <div class="lane-group human-lane">
              <div class="side-head">
                <span class="side-owner">
                  <img src="/harlan.png" alt="" width="24" height="24" class="lane-avatar human-ring">
                  <span class="side-label human-label">Main thread</span>
                </span>
                <span class="side-count">2 active</span>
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
            </div>

            <div class="parallel-divider" aria-hidden="true">
              <span class="p-bar human" />
              <span class="p-bar factory" />
              <span class="p-label">in parallel</span>
            </div>

            <div class="lane-group factory-lane">
              <div class="side-head handled-head">
                <span class="side-owner">
                  <img src="/sources/sydney/harlan-github-agent.png" alt="" width="24" height="24" class="lane-avatar factory-ring">
                  <span class="side-label factory-label">Boring work</span>
                </span>
                <span class="side-count factory-count">9 handled</span>
              </div>
              <ul class="thread-list handled-list">
                <li v-for="item in factoryHandled" :key="item.title" class="thread handled">
                  <UIcon name="i-lucide-check" class="check-ico" />
                  <span class="thread-title">{{ item.title }}</span>
                  <span class="thread-repo">{{ item.repo }}</span>
                </li>
              </ul>
            </div>
          </aside>

          <section class="chat">
            <header class="chat-head">
              <div class="chat-meta">
                <span class="chat-name">Stream SSR head entries</span>
                <span class="branch-pill">
                  <UIcon name="i-lucide-git-branch" class="branch-ico" />
                  unjs/unhead · feat/ssr-stream
                </span>
              </div>
              <span class="ready-tag">
                <span class="green-dot" />
                Ready
              </span>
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
                    <span class="path">packages/unhead/src/server/stream.ts</span>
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

                <p class="handed">
                  <img src="/sources/sydney/harlan-github-agent.png" alt="" width="18" height="18" class="handed-avatar">
                  <span>Opened <b>unjs/unhead#1172</b> · CI &amp; conflicts handed to factory</span>
                </p>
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

      <div class="notif-stack">
        <article class="notif deck-rise" :style="{ '--i': 1 }">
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

        <article class="notif deck-rise" :style="{ '--i': 2 }">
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

        <article
          v-for="(alert, idx) in factoryAlerts"
          :key="alert.title"
          class="notif factory-alert"
          :data-severity="alert.severity"
          :data-on="click >= 1 || undefined"
          :aria-hidden="click < 1 || undefined"
          :style="{ transitionDelay: click >= 1 ? `${idx * 65}ms` : '0ms' }"
        >
          <span class="app-icon" :style="{ background: alert.bg }">
            <UIcon :name="alert.icon" class="app-svg" />
          </span>
          <div class="notif-body">
            <div class="notif-head">
              <strong class="notif-title" :class="alert.severity === 'fail' ? 'fail-title' : 'alert-title'">{{ alert.title }}</strong>
              <span class="notif-time">{{ alert.time }}</span>
            </div>
            <p class="notif-text">
              {{ alert.text }}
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
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.tray-pill[data-alert] {
  border-color: color-mix(in oklab, var(--deck-human) 65%, transparent);
  background: color-mix(in oklab, var(--deck-human) 20%, #141720);
  color: var(--deck-human);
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

.amber-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--deck-human);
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
  padding: 24px 30px;
  background:
    radial-gradient(ellipse at 20% 80%, rgb(88 64 168 / 0.14), transparent 55%),
    radial-gradient(ellipse at 85% 20%, rgb(30 41 59 / 0.35), transparent 50%),
    #0b0d13;
}

.agent-app {
  display: grid;
  grid-template-rows: 40px minmax(0, 1fr);
  width: 1140px;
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
  gap: 16px;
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

.app-status {
  display: flex;
  align-items: center;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
}

.status-pill.calm {
  border: 1px solid rgb(52 211 153 / 0.35);
  background: rgb(52 211 153 / 0.12);
  color: #73daca;
}

.app-body {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  min-height: 0;
}

.sidebar {
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-right: 1px solid #1d212d;
  background: #11141c;
}

.lane-group {
  display: flex;
  flex-direction: column;
  margin: 8px;
  border-radius: 10px;
  border: 1px solid #1d212d;
  background: #141822;
}

.human-lane {
  border-left: 3px solid var(--deck-human);
}

.factory-lane {
  border-left: 3px solid var(--deck-factory);
  background: color-mix(in oklab, var(--deck-factory) 6%, #11141c);
}

.parallel-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 2px 14px;
}

.p-bar {
  display: block;
  width: 3px;
  height: 14px;
  border-radius: 1px;
}

.p-bar.human {
  background: var(--deck-human);
}

.p-bar.factory {
  background: var(--deck-factory);
}

.p-label {
  margin-left: 4px;
  color: #6b7280;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px 8px;
  border-bottom: 1px solid #1d212d;
}

.side-owner {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.lane-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}

.human-ring {
  box-shadow: 0 0 0 2px var(--deck-human);
}

.factory-ring {
  box-shadow: 0 0 0 2px var(--deck-factory);
}

.handled-head {
  border-bottom-color: color-mix(in oklab, var(--deck-factory) 22%, #1d212d);
}

.side-label {
  color: #9ca3af;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.human-label {
  color: var(--deck-human);
}

.factory-label {
  color: var(--deck-factory);
}

.side-count {
  color: #6b7280;
  font-family: var(--font-mono);
  font-size: 11px;
}

.factory-count {
  color: color-mix(in oklab, var(--deck-factory) 80%, #cbd5e1);
}

.thread-list {
  display: grid;
  align-content: start;
  gap: 2px;
  padding: 8px;
}

.thread {
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 9px;
  border-radius: 6px;
  color: #94a3b8;
  font-size: 13px;
}

.thread.active {
  background: #1c2030;
  color: #f3f4f6;
  font-weight: 600;
}

.thread.handled {
  color: #64748b;
  font-size: 12.5px;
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

.calm-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #475569;
}

.calm-dot.active {
  background: #34d399;
}

.check-ico {
  width: 13px;
  height: 13px;
  color: var(--deck-factory);
}

.chat {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  min-height: 0;
  background: #0d0f15;
}

.chat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 24px;
  border-bottom: 1px solid #1b1f2b;
}

.chat-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.chat-name {
  color: #f3f4f6;
  font-size: 15px;
  font-weight: 650;
}

.branch-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border: 1px solid #242938;
  border-radius: 6px;
  background: #141822;
  color: #8b95a8;
  font-family: var(--font-mono);
  font-size: 12px;
}

.branch-ico {
  width: 12px;
  height: 12px;
}

.ready-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #73daca;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
}

.chat-stream {
  display: grid;
  align-content: start;
  gap: 18px;
  padding: 22px 26px;
}

.user-msg {
  justify-self: end;
  max-width: 82%;
  padding: 11px 16px;
  border: 1px solid #282e3f;
  border-radius: 12px;
  background: #181c28;
  color: #f3f4f6;
  font-size: 16px;
  line-height: 1.4;
}

.agent-turn {
  display: grid;
  gap: 14px;
}

.tool-list {
  display: grid;
  gap: 8px;
}

.tool-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #cbd5e1;
  font-family: var(--font-mono);
  font-size: 14px;
}

.step-ico {
  width: 15px;
  height: 15px;
  color: #6b7280;
}

.tool-verb {
  color: #94a3b8;
}

.path {
  color: #7aa2f7;
}

.cmd {
  color: #9ece6a;
}

.diff-stat {
  margin-left: auto;
  font-size: 12.5px;
}

.add {
  color: #34d399;
}

.del {
  color: #f87171;
}

.pass-pill {
  margin-left: auto;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgb(52 211 153 / 0.14);
  color: #73daca;
  font-size: 12px;
}

.snippet {
  display: grid;
  gap: 3px;
  margin: 0;
  padding: 12px 16px;
  border: 1px solid #222736;
  border-left: 2px solid var(--deck-factory);
  border-radius: 8px;
  background: #12151e;
  font-family: var(--font-mono);
  font-size: 15px;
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

.handed {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border: 1px solid color-mix(in oklab, var(--deck-factory) 35%, #222736);
  border-radius: 8px;
  background: color-mix(in oklab, var(--deck-factory) 10%, #12151e);
  color: #cbd5e1;
  font-size: 14px;
}

.handed b {
  color: #f3f4f6;
  font-family: var(--font-mono);
}

.handed-avatar {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  object-fit: cover;
}

.composer {
  display: grid;
  gap: 10px;
  margin: 0 24px 20px;
  padding: 12px 14px;
  border: 1px solid #262c3d;
  border-radius: 12px;
  background: #131620;
}

.composer-text {
  color: #e5e7eb;
  font-size: 15px;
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
  height: 17px;
  margin-left: 3px;
  vertical-align: -3px;
  background: var(--deck-human);
  animation: blink 1s steps(2) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.notif-stack {
  position: absolute;
  top: 18px;
  right: 22px;
  display: grid;
  gap: 10px;
  width: 450px;
}

.notif {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding: 11px 15px;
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
  width: 40px;
  height: 40px;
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

.fail-title {
  color: #f87171;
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

.factory-alert[data-severity='fail'] {
  border-color: color-mix(in oklab, #f87171 60%, rgb(255 255 255 / 0.14));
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
