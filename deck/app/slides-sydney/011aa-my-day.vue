<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { defineSlide } from '#imports'
import { highlightLines } from '~/utils/highlightLines'

/**
 * Show, don't tell: starts in a modern desktop agentic chat UI with ~20 parallel
 * agent threads all running at once, then 28 native OS notifications accelerate
 * from the right edge until they swallow the entire desktop (bell -> 99+).
 */
interface AgentThread {
  title: string
  repo: string
  status: 'working' | 'input'
  active?: boolean
}

const threads: AgentThread[] = [
  { title: 'Stream SSR head entries', repo: 'unhead', status: 'working', active: true },
  { title: 'Fix i18n sitemap 404s', repo: 'nuxt-seo', status: 'working' },
  { title: 'D1 query timeout spike', repo: 'gscdump', status: 'input' },
  { title: 'Hydration N+1 count query', repo: 'skilld', status: 'working' },
  { title: 'Bun font loader fallback', repo: 'og-image', status: 'working' },
  { title: 'Chromium hang on Node 24', repo: 'unlighthouse', status: 'working' },
  { title: 'Rust WASM OOM in CI', repo: 'mdream', status: 'working' },
  { title: 'Trailing slash redirect loop', repo: 'sitemap', status: 'input' },
  { title: 'Preview robots.txt cache', repo: 'robots', status: 'working' },
  { title: 'Review #488 script loader', repo: 'nuxt/scripts', status: 'working' },
  { title: 'Rebase #1104 lockfile', repo: 'unhead', status: 'working' },
  { title: 'LCP regression on /docs', repo: 'nuxtseo.com', status: 'working' },
  { title: 'Registry sync 429 backoff', repo: 'skilld', status: 'working' },
  { title: 'Vite 8.1 Renovate batch', repo: 'nuxt-seo', status: 'working' },
  { title: 'Svelte 5 adapter tests', repo: 'unhead', status: 'working' },
  { title: 'CF Workers stream buffer', repo: 'mdream', status: 'working' },
  { title: 'Invoice PDF export route', repo: 'gscdump', status: 'input' },
  { title: 'FAQPage schema types', repo: 'schema-org', status: 'working' },
  { title: 'Flaky Node 22 timeout', repo: 'nuxt-seo', status: 'working' },
  { title: 'Indexing API quota retry', repo: 'req-index', status: 'working' },
]

interface NativeNotification {
  icon: string
  bg: string
  title: string
  body: string
  time: string
  x: number
  y: number
}

const notifications: NativeNotification[] = [
  // Wave 1: normal right-edge column (6)
  { icon: 'i-simple-icons-githubactions', bg: '#1f6feb', title: 'CI failed · harlan-zw/nuxt-seo', body: 'test (ubuntu-latest) exited with code 1', time: 'now', x: 18, y: 14 },
  { icon: 'i-simple-icons-sentry', bg: '#4a2b6b', title: 'Sentry · gscdump.com', body: 'TypeError: Cannot read properties of undefined', time: 'now', x: 18, y: 108 },
  { icon: 'i-simple-icons-github', bg: '#24292f', title: 'unjs/unhead #1104', body: 'This branch has conflicts that must be resolved', time: '1m', x: 18, y: 202 },
  { icon: 'i-simple-icons-discord', bg: '#5865f2', title: 'Discord · #nuxt-seo', body: 'sitemap i18n routes 404 after Nuxt 4.7?', time: '1m', x: 18, y: 296 },
  { icon: 'i-simple-icons-github', bg: '#24292f', title: 'harlan-zw/unlighthouse #456', body: 'New issue: chromium hangs on Node 24', time: '2m', x: 18, y: 390 },
  { icon: 'i-lucide-mail', bg: '#d93025', title: 'Mail · Nuxt SEO Pro', body: 'Re: transfer license key to team account', time: '3m', x: 18, y: 484 },

  // Wave 2: spills into column 2 (6)
  { icon: 'i-simple-icons-githubactions', bg: '#1f6feb', title: 'CI failed · skilld-dev/skilld.dev', body: 'vitest worker timed out after 30000ms', time: 'now', x: 382, y: 36 },
  { icon: 'i-simple-icons-renovate', bg: '#008b7d', title: 'Renovate · 14 PRs waiting', body: 'vite 8.1, vitest 5.1, nuxt 4.7, wrangler…', time: 'now', x: 368, y: 132 },
  { icon: 'i-simple-icons-sentry', bg: '#4a2b6b', title: 'Sentry · nuxtseo.com', body: '502 spike · D1_ERROR query duration exceeded', time: 'now', x: 396, y: 228 },
  { icon: 'i-simple-icons-discord', bg: '#5865f2', title: 'Discord · Direct Message', body: 'does mdream stream on Cloudflare Workers?', time: '1m', x: 374, y: 324 },
  { icon: 'i-lucide-chart-line', bg: '#b45309', title: 'Site monitor · 11 sites', body: 'LCP regressed on nuxtseo.com/docs (+420ms)', time: '2m', x: 390, y: 420 },
  { icon: 'i-simple-icons-github', bg: '#24292f', title: 'nuxt-modules/og-image #312', body: 'New comment: any ETA on Bun font support?', time: '2m', x: 364, y: 516 },

  // Wave 3: swallows column 3 (6)
  { icon: 'i-simple-icons-githubactions', bg: '#1f6feb', title: 'CI failed · unjs/unhead', body: 'typecheck failed in @unhead/vue (3 errors)', time: 'now', x: 742, y: 20 },
  { icon: 'i-simple-icons-sentry', bg: '#4a2b6b', title: 'Sentry · skilld.dev', body: '429 rate limit exceeded on registry sync', time: 'now', x: 760, y: 116 },
  { icon: 'i-simple-icons-github', bg: '#24292f', title: 'nuxt-modules/sitemap #519', body: 'PR opened: fix trailing slash redirect loop', time: 'now', x: 730, y: 214 },
  { icon: 'i-lucide-mail', bg: '#d93025', title: 'Mail · gscdump', body: 'Invoice PDF needed for finance team', time: '1m', x: 754, y: 310 },
  { icon: 'i-simple-icons-discord', bg: '#5865f2', title: 'Discord · #unhead', body: 'hey @harlan hydration mismatch with useSeoMeta', time: '1m', x: 736, y: 406 },
  { icon: 'i-simple-icons-githubactions', bg: '#1f6feb', title: 'CI failed · harlan-zw/mdream', body: 'rust-wasm build OOM killed (exit 137)', time: '1m', x: 758, y: 502 },

  // Wave 4: buries the far left of the screen completely (6)
  { icon: 'i-simple-icons-github', bg: '#24292f', title: 'nuxt-modules/robots #241', body: 'New issue: robots.txt cached on preview deploy', time: 'now', x: 1112, y: 44 },
  { icon: 'i-simple-icons-renovate', bg: '#008b7d', title: 'Renovate · harlan-zw/nuxt-seo', body: 'Lockfile maintenance · 22 packages updated', time: 'now', x: 1094, y: 142 },
  { icon: 'i-simple-icons-sentry', bg: '#4a2b6b', title: 'Sentry · Request Indexing', body: 'Quota exceeded · Google Indexing API 429', time: 'now', x: 1126, y: 240 },
  { icon: 'i-simple-icons-discord', bg: '#5865f2', title: 'Discord · #nuxt-seo', body: 'bump? anyone seeing og-image 500 in prod?', time: 'now', x: 1102, y: 338 },
  { icon: 'i-simple-icons-github', bg: '#24292f', title: 'nuxt/scripts #488', body: 'Requested your review · 14 files changed', time: 'now', x: 1120, y: 434 },
  { icon: 'i-lucide-mail', bg: '#d93025', title: 'Mail · GitHub Sponsors', body: 'Receipt / sponsorship tier question', time: 'now', x: 1098, y: 528 },

  // Wave 5: final deadpan pile-on right over the seams (4)
  { icon: 'i-simple-icons-githubactions', bg: '#1f6feb', title: 'CI failed · harlan-zw/nuxt-seo', body: 're-run failed on Node 22 (flaky timeout)', time: 'now', x: 562, y: 176 },
  { icon: 'i-simple-icons-github', bg: '#24292f', title: 'unjs/unhead #1104', body: 'bump? any update on merging this?', time: 'now', x: 924, y: 274 },
  { icon: 'i-simple-icons-discord', bg: '#5865f2', title: 'Discord · Direct Message', body: 'quick 5 min call? urgent prod issue', time: 'now', x: 204, y: 358 },
  { icon: 'i-simple-icons-sentry', bg: '#4a2b6b', title: 'Sentry · 12 new issues', body: 'Alert rule triggered across 3 projects', time: 'now', x: 584, y: 452 },
]

/** Starts normal (350ms, 900ms, 1.4s), then turns into an unstoppable exponential avalanche. */
const arrivalMs = notifications.map((_, i) => i === 0 ? 350 : Math.round(350 + 550 * Math.min(i, 4) + Math.max(0, i - 4) * 120 - Math.max(0, i - 10) * 42))

const visibleCount = ref(0)
const unread = ref(0)
const timers: ReturnType<typeof setTimeout>[] = []

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    visibleCount.value = notifications.length
    unread.value = 99
    return
  }

  for (let i = 0; i < notifications.length; i++) {
    const ms = arrivalMs[i]!
    timers.push(setTimeout(() => {
      visibleCount.value = i + 1
      unread.value = Math.min(99, i < 6 ? i + 1 : 6 + (i - 5) * 4)
    }, ms))
  }
  timers.push(setTimeout(() => {
    unread.value = 99
  }, 4650))
})

onBeforeUnmount(() => {
  for (const t of timers)
    clearTimeout(t)
})

const diffPreview = highlightLines([
  'export function renderSSRHead(head: Unhead) {',
  '  return renderToStream(head.resolveTags())',
  '}',
].join('\n'), 'ts')

defineSlide({
  title: 'What does my day look like?',
  chapter: 'Why',
})
</script>

<template>
  <DeckHeading size="md">
    What does my day look like?
  </DeckHeading>

  <div class="desktop deck-panel deck-rise" role="img" aria-label="A desktop running a modern agentic chat workspace with 20 concurrent agent threads working in the left sidebar and an active coding chat in the middle gets completely buried by twenty-eight native OS notifications flooding across the entire screen from GitHub Actions, Sentry, GitHub, Discord, Mail, Renovate, and site monitoring while the unread badge hits 99+.">
    <header class="os-bar" aria-hidden="true">
      <div class="os-left">
        <span class="ws active" />
        <span class="ws" />
        <span class="ws" />
      </div>
      <span class="os-clock">Thu 09:14</span>
      <div class="os-right">
        <UIcon name="i-lucide-wifi" class="os-ico" />
        <UIcon name="i-lucide-volume-2" class="os-ico" />
        <span class="bell" :data-hot="unread > 0 || undefined">
          <UIcon name="i-lucide-bell" class="os-ico" />
          <span v-if="unread > 0" class="badge">{{ unread >= 99 ? '99+' : unread }}</span>
        </span>
      </div>
    </header>

    <div class="wallpaper" aria-hidden="true">
      <div class="agent-app" :data-buried="visibleCount >= 10 || undefined">
        <div class="app-chrome">
          <span class="lights">
            <span class="dot" /><span class="dot" /><span class="dot" />
          </span>
          <span class="app-title">
            <UIcon name="i-lucide-panel-left" class="chrome-ico" />
            <span>Agents</span>
          </span>
          <div class="app-status">
            <span class="status-pill running">
              <span class="mini-spin" />
              17 working
            </span>
            <span class="status-pill waiting">
              <span class="wait-dot" />
              3 need input
            </span>
          </div>
        </div>

        <div class="app-body">
          <aside class="sidebar">
            <div class="side-head">
              <span class="side-label">Threads</span>
              <span class="side-count">20 active</span>
            </div>
            <ul class="thread-list">
              <li
                v-for="(thread, idx) in threads"
                :key="`${thread.repo}-${idx}`"
                class="thread"
                :class="{ active: thread.active }"
              >
                <span v-if="thread.status === 'working'" class="mini-spin" :style="{ animationDelay: `${(idx % 6) * -140}ms` }" />
                <span v-else class="wait-dot" />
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
                  unjs/unhead · feat/ssr-stream
                </span>
              </div>
              <span class="working-tag">
                <span class="mini-spin" />
                Working
              </span>
            </header>

            <div class="chat-stream">
              <div class="user-msg">
                ship streaming SSR head entries for Vue and React
              </div>

              <div class="agent-turn">
                <p class="thought">
                  <UIcon name="i-lucide-chevron-down" class="step-ico" />
                  Thought for 8s
                </p>
                <div class="tool-list">
                  <p class="tool-row">
                    <UIcon name="i-lucide-file-code" class="step-ico" />
                    <span class="tool-verb">Read</span>
                    <span class="path">packages/unhead/src/server/renderSSRHead.ts</span>
                  </p>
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
                    <span class="cmd">pnpm test packages/unhead</span>
                    <span class="pass-pill">✓ 42 passed</span>
                  </p>
                </div>

                <p class="streaming">
                  <span class="mini-spin" />
                  <span>Updating Vue &amp; React streaming adapter tests…</span>
                </p>
              </div>
            </div>

            <div class="composer">
              <p class="composer-text">
                <span>fix the flaky CI on nuxt-seo too, and check Sentry</span>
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

      <article
        v-for="(item, index) in notifications"
        :key="`${item.title}-${index}`"
        class="notif"
        :data-in="index < visibleCount || undefined"
        :style="{ right: `${item.x}px`, top: `${item.y}px`, zIndex: 10 + index }"
      >
        <span class="app-icon" :style="{ background: item.bg }">
          <UIcon :name="item.icon" class="app-svg" />
        </span>
        <div class="notif-body">
          <div class="notif-head">
            <strong class="notif-title">{{ item.title }}</strong>
            <span class="notif-time">{{ item.time }}</span>
          </div>
          <p class="notif-text">
            {{ item.body }}
          </p>
        </div>
      </article>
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
  right: -13px;
  display: grid;
  place-items: center;
  min-width: 22px;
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

.wallpaper {
  position: relative;
  min-height: 0;
  padding: 24px 30px;
  background:
    radial-gradient(ellipse at 20% 80%, rgb(88 64 168 / 0.14), transparent 55%),
    radial-gradient(ellipse at 85% 20%, rgb(30 41 59 / 0.35), transparent 50%),
    #0b0d13;
}

/* Modern desktop agentic chat window (Antigravity / Codex / Claude Desktop / Cursor style). */
.agent-app {
  display: grid;
  grid-template-rows: 40px minmax(0, 1fr);
  width: 1170px;
  height: 100%;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.11);
  border-radius: 12px;
  background: #0f1117;
  box-shadow: 0 28px 64px rgb(0 0 0 / 0.6);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', sans-serif;
  transition: opacity 0.45s ease;
}

.agent-app[data-buried] {
  opacity: 0.28;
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
  gap: 8px;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}

.status-pill.running {
  border: 1px solid color-mix(in oklab, var(--deck-factory) 40%, transparent);
  background: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  color: #d8cfff;
}

.status-pill.waiting {
  border: 1px solid color-mix(in oklab, var(--deck-human) 42%, transparent);
  background: color-mix(in oklab, var(--deck-human) 14%, transparent);
  color: var(--deck-human);
}

.app-body {
  display: grid;
  grid-template-columns: 332px minmax(0, 1fr);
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
  gap: 1px;
  padding: 6px 8px;
  overflow: hidden;
  mask-image: linear-gradient(180deg, #000 0%, #000 92%, transparent 100%);
}

.thread {
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  height: 27px;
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

.mini-spin {
  display: inline-block;
  flex: none;
  width: 11px;
  height: 11px;
  border: 1.8px solid rgb(196 181 253 / 0.25);
  border-top-color: var(--deck-factory);
  border-radius: 50%;
  animation: spin 1.05s linear infinite;
}

.wait-dot {
  display: inline-block;
  flex: none;
  width: 8px;
  height: 8px;
  margin-left: 1px;
  border-radius: 50%;
  background: var(--deck-human);
}

@keyframes spin {
  to { transform: rotate(360deg); }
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

.working-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #c4b5fd;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
}

.chat-stream {
  display: grid;
  align-content: start;
  gap: 16px;
  padding: 20px 26px;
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
  gap: 12px;
}

.thought {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #7c8598;
  font-size: 13.5px;
  font-weight: 500;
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

.streaming {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 2px;
  color: #a5b4fc;
  font-size: 14px;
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

.notif {
  position: absolute;
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  align-items: center;
  gap: 13px;
  width: 416px;
  padding: 13px 16px;
  border: 1px solid rgb(255 255 255 / 0.14);
  border-top-color: rgb(255 255 255 / 0.24);
  border-radius: 14px;
  background: rgb(32 35 44 / 0.96);
  box-shadow: 0 14px 36px rgb(0 0 0 / 0.58), 0 1px 0 rgb(255 255 255 / 0.06) inset;
  backdrop-filter: blur(20px);
  pointer-events: none;
  opacity: 0;
  transform: translate3d(52px, -4px, 0) scale(0.96);
  transition: opacity 0.2s cubic-bezier(0.2, 0.9, 0.2, 1), transform 0.24s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.notif[data-in] {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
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

@media (prefers-reduced-motion: reduce) {
  .notif,
  .agent-app {
    transition: none;
  }

  .cursor,
  .mini-spin {
    animation: none;
  }
}
</style>
