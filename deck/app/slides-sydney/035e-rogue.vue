<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'
import { highlightLines } from '~/utils/highlightLines'

const click = useDeckClickCount()

const commitDiffRaw = [
  '  "github": {',
  '    "auth": "personal_token",',
  '    "allowed_owners": [',
  '      "harlan-zw",',
  '      "nuxt"',
  '    ]',
  '  }',
].join('\n')

const commitDiffLines = highlightLines(commitDiffRaw, 'json').map((html, idx) => {
  const added = idx === 4
  const oldNum = added ? '' : String(12 + (idx > 4 ? idx - 1 : idx))
  const newNum = String(12 + idx)
  return { html, added, oldNum, newNum }
})

/** Real nuxt/nuxt.com PRs from Hugo's 20 August 2026 screenshot, plus org repos touched by allowed_owners: nuxt. */
const realPrs = [
  { repo: 'nuxt/nuxt.com', num: 1712, title: 'feat(templates): Add Hoachnt Portfolio Template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 1658, title: 'feat(templates): Added Portfolio Template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 1781, title: 'docs(github-pages): Improve doc on github-pages deployment', action: 'reviewed' },
  { repo: 'nuxt/nuxt.com', num: 1724, title: 'feat(templates): add saas-boilerplate.dev', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 1788, title: 'Added Nexus AI Startup Marketing Website Template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 1797, title: 'Added Taskify SaaS Marketing Website Template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 1858, title: 'feat(templates): add nuxt-one template', action: 'reviewed' },
  { repo: 'nuxt/nuxt.com', num: 1808, title: 'docs: add cloudflare workers section', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 1884, title: 'feat(templates): add nuxtbe.dev template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 1939, title: 'docs: Add Azion deployment guide', action: 'reviewed' },
  { repo: 'nuxt/nuxt.com', num: 2012, title: 'docs: add Sevalla deployment documentation', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2193, title: 'feat: add NuxtStart template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2059, title: 'feat(templates): add ShipAhead template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2289, title: 'feat(showcase): add Trail Appliances', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2067, title: 'feat(templates): add Ghost Blog to templates', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2110, title: 'feat(modules): display module compatibility', action: 'reviewed' },
  { repo: 'nuxt/nuxt.com', num: 2185, title: 'docs: save the date template', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2166, title: 'feat(showcase): add BulkPicTools', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2204, title: 'fix(a11y): improve accessibility for Lighthouse score', action: 'reviewed' },
  { repo: 'nuxt/nuxt.com', num: 2216, title: 'docs(blog): add nuxt hints 1.0 announcement', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2196, title: 'docs(Showcase): add RevX to showcase.yml', action: 'triaged' },
  { repo: 'nuxt/nuxt.com', num: 2268, title: 'fix(mcp): resolve legacy documentation paths', action: 'reviewed' },
] as const

interface FeedRow {
  seq: number
  repo: string
  num: number
  title: string
  action: string
}

const streamed = ref<FeedRow[]>([])
const triageCount = ref(0)
let streamTimer: ReturnType<typeof setTimeout> | null = null

function stopStream() {
  if (streamTimer) {
    clearTimeout(streamTimer)
    streamTimer = null
  }
}

function scheduleNext() {
  if (click.value !== 1)
    return
  const n = triageCount.value
  const src = realPrs[n % realPrs.length]!
  const nextNum = n < realPrs.length ? src.num : src.num + Math.floor(n / realPrs.length) * 37
  triageCount.value = n + 1
  streamed.value = [
    { seq: n + 1, repo: src.repo, num: nextNum, title: src.title, action: src.action },
    ...streamed.value.slice(0, 11),
  ]
  // Accelerate rapidly from 340ms down to 55ms so the feed visibly snowballs.
  const delay = Math.max(55, Math.round(340 * (0.86 ** n)))
  streamTimer = setTimeout(scheduleNext, delay)
}

watch(click, (val) => {
  stopStream()
  if (val === 0) {
    streamed.value = []
    triageCount.value = 0
  }
  else if (val === 1) {
    if (triageCount.value === 0) {
      streamed.value = []
    }
    scheduleNext()
  }
  else if (val >= 2 && streamed.value.length === 0) {
    // Jumping straight to click >= 2 (e.g. overview thumbnails) shows a frozen burst behind Hugo.
    triageCount.value = 184
    streamed.value = realPrs.slice(0, 12).map((p, i) => ({ seq: 184 - i, ...p }))
  }
}, { immediate: true })

onUnmounted(stopStream)

const showFlood = computed(() => click.value >= 1)
const showHugo = computed(() => click.value >= 2)
const showLimits = computed(() => click.value >= 3)

defineSlide({
  title: 'Is this normal?',
  chapter: 'Lessons',
  clicks: 3,
})
</script>

<template>
  <div class="stage">
    <!-- Click 0: authentic dark-mode GitHub commit diff -->
    <figure v-if="!showFlood" class="gh-commit deck-rise" aria-label="GitHub commit by harlan-zw on 20 August 2026: chore(config): add nuxt org for nuxt/scripts. Diff in hogwild/config.json adds nuxt to github.allowed_owners under personal_token auth.">
      <header class="gh-commit-head">
        <strong class="gh-commit-msg">chore(config): add nuxt org for nuxt/scripts</strong>
        <div class="gh-commit-meta">
          <img src="/harlan.png" alt="" width="30" height="30" class="gh-avatar">
          <strong class="gh-author">harlan-zw</strong>
          <span class="gh-dim">committed on 20 Aug 2026</span>
          <span class="gh-verified">Verified</span>
        </div>
      </header>

      <div class="gh-file-bar">
        <span class="gh-diffstat" aria-hidden="true">
          <span class="stat-plus">+1</span>
          <i class="sq-add" />
          <i class="sq-empty" />
          <i class="sq-empty" />
          <i class="sq-empty" />
        </span>
        <code class="gh-file-path">hogwild/config.json</code>
      </div>

      <pre class="gh-diff" role="region" aria-label="Unified diff adding nuxt to allowed_owners"><div
          v-for="line in commitDiffLines"
          :key="line.newNum"
          class="dline"
          :class="{ added: line.added }"
      ><span class="ln">{{ line.oldNum }}</span><span class="ln">{{ line.newNum }}</span><span class="sig">{{ line.added ? '+' : '' }}</span><code class="dcode" v-html="line.html" /></div></pre>
    </figure>

    <!-- Click 1-2: authentic GitHub Notifications inbox flood (+ Hugo Discord overlay on click 2) -->
    <div v-else-if="!showLimits" class="flood-wrap">
      <div class="gh-inbox" :data-frozen="showHugo || undefined" aria-label="GitHub Notifications inbox flooding with pull request updates across nuxt/nuxt.com">
        <header class="gh-inbox-top">
          <span class="gh-inbox-left">
            <span class="gh-check" aria-hidden="true" />
            <span class="gh-select">Select all</span>
          </span>
          <span class="gh-inbox-right">
            <span class="gh-unread-pill">{{ triageCount }} unread</span>
            <span class="gh-btn">Mark as done</span>
          </span>
        </header>

        <div class="gh-repo-bar">
          <strong class="gh-repo-name">nuxt/nuxt.com</strong>
          <span class="gh-repo-meta">harlan-zw · personal token</span>
        </div>

        <ul class="gh-rows">
          <li v-for="row in streamed" :key="row.seq" class="gh-row">
            <span class="gh-unread-dot" aria-hidden="true" />
            <span class="gh-check" aria-hidden="true" />
            <UIcon name="i-lucide-git-pull-request" class="gh-pr-ico" aria-hidden="true" />
            <span class="gh-pr-num">#{{ row.num }}</span>
            <span class="gh-pr-title">{{ row.title }}</span>
            <span class="gh-reason">{{ row.action === 'reviewed' ? 'review requested' : 'subscribed' }}</span>
            <img src="/sources/sydney/harlan-github-agent.png" alt="" width="24" height="24" class="gh-row-avatar">
            <span class="gh-ago">just now</span>
          </li>
        </ul>
      </div>

      <!-- Click 2: Hugo pops in over the frozen flood -->
      <div v-if="showHugo" class="hugo-overlay">
        <DeckShot
          class="hugo-shot"
          src="/sources/sydney/rogue-message-2026-08-20.png"
          alt="Discord message from Hugo, Nuxt team, 20 August 2026 at 10:51 PM: Hey Harlan! I just wanted to know if this is normal? If everything is under control. Attached: a GitHub notifications list of nuxt/nuxt.com PRs, all updated 6 to 9 minutes ago. Other contributors' avatars are blurred."
          :width="1256"
          :height="830"
        />
      </div>
    </div>

    <!-- Click 3: instant hand-drawn joke — two thumbs up + WOW! for adding rate limits -->
    <div v-else class="doodle-card deck-rise" role="img" aria-label="A hand-drawn sketch showing two thumbs up, a jagged WOW starburst, a green checkmark, and RATE LIMITS written across the canvas.">
      <svg viewBox="0 0 880 540" class="paint-svg" aria-hidden="true">
        <!-- Jagged comic WOW! starburst -->
        <g transform="translate(748 118) rotate(-11)">
          <polygon
            points="0,-92 24,-42 78,-64 52,-18 106,0 52,22 80,68 24,44 0,92 -24,44 -78,68 -52,22 -106,0 -52,-18 -78,-64 -24,-42"
            fill="#ffe600"
            stroke="#e60000"
            stroke-width="7"
            stroke-linejoin="round"
          />
          <text x="0" y="16" text-anchor="middle" class="paint-wow">WOW!</text>
        </g>

        <!-- Hand-drawn RATE LIMITS title + wobbly green underline -->
        <text x="330" y="138" text-anchor="middle" class="paint-h1">RATE LIMITS</text>
        <path d="M 78 162 Q 215 148, 340 165 T 582 156" fill="none" stroke="#22c55e" stroke-width="10" stroke-linecap="round" />

        <!-- Left chunky thumbs up -->
        <g transform="translate(118 205) rotate(-7)">
          <rect x="0" y="128" width="66" height="106" rx="8" fill="#1d4ed8" stroke="#111" stroke-width="8" />
          <path
            d="M 64 134 C 90 132, 114 96, 120 46 C 124 14, 158 14, 162 46 C 165 76, 154 106, 150 124 L 222 124 C 242 124, 246 154, 224 158 C 242 162, 244 188, 220 192 C 236 196, 234 220, 210 222 C 222 228, 216 248, 194 248 L 88 248 C 72 248, 64 238, 64 226 Z"
            fill="#ffdc3d"
            stroke="#111"
            stroke-width="8"
            stroke-linejoin="round"
          />
          <path d="M 164 158 L 220 158 M 164 192 L 216 192 M 164 222 L 208 222" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" />
          <path d="M 140 -8 L 144 -34 M 182 8 L 206 -12 M 96 14 L 74 -4" fill="none" stroke="#ff6b00" stroke-width="7" stroke-linecap="round" />
        </g>

        <!-- Right chunky thumbs up (mirrored) -->
        <g transform="translate(762 205) scale(-1, 1) rotate(-7)">
          <rect x="0" y="128" width="66" height="106" rx="8" fill="#1d4ed8" stroke="#111" stroke-width="8" />
          <path
            d="M 64 134 C 90 132, 114 96, 120 46 C 124 14, 158 14, 162 46 C 165 76, 154 106, 150 124 L 222 124 C 242 124, 246 154, 224 158 C 242 162, 244 188, 220 192 C 236 196, 234 220, 210 222 C 222 228, 216 248, 194 248 L 88 248 C 72 248, 64 238, 64 226 Z"
            fill="#ffdc3d"
            stroke="#111"
            stroke-width="8"
            stroke-linejoin="round"
          />
          <path d="M 164 158 L 220 158 M 164 192 L 216 192 M 164 222 L 208 222" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" />
          <path d="M 140 -8 L 144 -34 M 182 8 L 206 -12 M 96 14 L 74 -4" fill="none" stroke="#ff6b00" stroke-width="7" stroke-linecap="round" />
        </g>

        <!-- Big green checkmark in the middle -->
        <path d="M 398 345 L 434 388 L 500 282" fill="none" stroke="#22c55e" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Scrawled caption -->
        <text x="440" y="505" text-anchor="middle" class="paint-sub">problem solved :)</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  display: grid;
  align-items: center;
  width: 100%;
  max-width: 1440px;
  height: 100%;
  margin: 0 auto;
}

/* Click 0: authentic dark-mode GitHub commit + unified diff */
.gh-commit {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid #30363d;
  border-radius: 16px;
  background: #0d1117;
  color: #f0f6fc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
  box-shadow: 0 28px 64px rgb(0 0 0 / 0.55);
}

.gh-commit-head {
  display: grid;
  gap: 14px;
  padding: 24px 32px;
  border-bottom: 1px solid #30363d;
  background: #161b22;
}

.gh-commit-msg {
  color: #f0f6fc;
  font-size: 30px;
  font-weight: 650;
  line-height: 1.2;
}

.gh-commit-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 21px;
  line-height: 1.2;
}

.gh-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid #30363d;
  object-fit: cover;
}

.gh-author {
  color: #f0f6fc;
  font-weight: 600;
}

.gh-dim {
  color: #8b949e;
}

.gh-verified {
  margin-left: auto;
  padding: 3px 12px;
  border: 1px solid #2ea043;
  border-radius: 999px;
  color: #3fb950;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.1;
}

.gh-file-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 32px;
  border-bottom: 1px solid #30363d;
  background: #161b22;
  font-family: var(--font-mono);
  font-size: 20px;
}

.gh-diffstat {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.stat-plus {
  margin-right: 4px;
  color: #3fb950;
  font-weight: 600;
}

.sq-add,
.sq-empty {
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 2px;
}

.sq-add {
  background: #3fb950;
}

.sq-empty {
  background: #30363d;
}

.gh-file-path {
  color: #e6edf3;
}

.gh-diff {
  display: grid;
  margin: 0;
  padding: 12px 0;
  font-family: var(--font-mono);
  font-size: 28px;
  line-height: 1.65;
}

.dline {
  display: grid;
  grid-template-columns: 64px 64px 40px minmax(0, 1fr);
  align-items: center;
  color: #c9d1d9;
}

.dline .ln {
  display: block;
  padding-right: 16px;
  color: #6e7681;
  font-size: 22px;
  line-height: 46px;
  text-align: right;
  user-select: none;
}

.dline .sig {
  display: block;
  line-height: 46px;
  text-align: center;
  user-select: none;
}

.dcode {
  display: block;
  padding-right: 28px;
  line-height: 46px;
  white-space: pre;
}

.dline.added {
  background: rgb(46 160 67 / 0.18);
  color: #f0f6fc;
}

.dline.added .ln {
  background: rgb(46 160 67 / 0.28);
  color: #7ee787;
}

.dline.added .sig {
  color: #3fb950;
  font-weight: 700;
}

.flood-wrap {
  position: relative;
  display: grid;
  align-items: center;
  height: 100%;
}

/* Click 1: authentic dark-mode GitHub Notifications inbox (matching Hugo's screenshot) */
.gh-inbox {
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr);
  height: 780px;
  overflow: hidden;
  border: 1px solid #30363d;
  border-radius: 14px;
  background: #0d1117;
  color: #e6edf3;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
  box-shadow: 0 28px 64px rgb(0 0 0 / 0.55);
  transition: opacity 0.35s var(--deck-ease), filter 0.35s var(--deck-ease);
}

.gh-inbox[data-frozen] {
  opacity: 0.22;
  filter: blur(2px);
}

.gh-inbox-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  border-bottom: 1px solid #30363d;
  background: #161b22;
  font-size: 18px;
}

.gh-inbox-left,
.gh-inbox-right {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.gh-select {
  color: #c9d1d9;
  font-weight: 500;
}

.gh-unread-pill {
  padding: 3px 12px;
  border-radius: 999px;
  background: #1f6feb;
  color: #fff;
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.gh-btn {
  padding: 5px 14px;
  border: 1px solid #30363d;
  border-radius: 6px;
  background: #21262d;
  color: #c9d1d9;
  font-size: 16px;
  font-weight: 500;
}

.gh-repo-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 22px;
  border-bottom: 1px solid #30363d;
  background: #161b22;
}

.gh-repo-name {
  color: #e6edf3;
  font-size: 18px;
  font-weight: 600;
}

.gh-repo-meta {
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 16px;
}

.gh-rows {
  display: grid;
  align-content: start;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
}

.gh-row {
  display: grid;
  grid-template-columns: 10px 18px 20px 84px minmax(0, 1fr) auto 26px 96px;
  align-items: center;
  gap: 14px;
  padding: 15px 22px;
  border-bottom: 1px solid #21262d;
  background: #0d1117;
  font-size: 20px;
  line-height: 1.25;
  animation: flood-in 0.14s var(--deck-ease) both;
}

@keyframes flood-in {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.gh-unread-dot {
  display: block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #2f81f7;
}

.gh-check {
  display: block;
  width: 17px;
  height: 17px;
  border: 1.5px solid #30363d;
  border-radius: 4px;
  background: #0d1117;
}

.gh-pr-ico {
  width: 20px;
  height: 20px;
  color: #3fb950;
}

.gh-pr-num {
  color: #8b949e;
  font-family: var(--font-mono);
  font-size: 18px;
}

.gh-pr-title {
  overflow: hidden;
  color: #e6edf3;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gh-reason {
  color: #8b949e;
  font-size: 17px;
  white-space: nowrap;
}

.gh-row-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid #30363d;
  object-fit: cover;
}

.gh-ago {
  color: #8b949e;
  font-size: 17px;
  text-align: right;
  white-space: nowrap;
}

.hugo-overlay {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 2;
  animation: hugo-pop 0.32s cubic-bezier(0.2, 0.9, 0.25, 1.05) both;
}

@keyframes hugo-pop {
  from {
    opacity: 0;
    transform: scale(0.94) translateY(18px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.hugo-shot {
  max-height: 780px;
  border: 2px solid var(--deck-human);
  border-radius: var(--deck-radius);
}

/* Click 3: hand-drawn MS Paint-style doodle floating directly on the slide canvas */
.doodle-card {
  display: grid;
  place-items: center;
  height: 760px;
  padding: var(--deck-s-5);
  overflow: hidden;
}

.paint-svg {
  width: 100%;
  height: 100%;
}

.paint-h1 {
  fill: var(--ui-text-highlighted);
  font-family: 'Comic Sans MS', 'Chalkboard SE', 'Segoe Print', cursive, sans-serif;
  font-size: 74px;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.paint-wow {
  fill: #e60000;
  font-family: 'Comic Sans MS', 'Chalkboard SE', 'Segoe Print', cursive, sans-serif;
  font-size: 46px;
  font-weight: 900;
}

.paint-sub {
  fill: #60a5fa;
  font-family: 'Comic Sans MS', 'Chalkboard SE', 'Segoe Print', cursive, sans-serif;
  font-size: 46px;
  font-weight: 700;
}
</style>
