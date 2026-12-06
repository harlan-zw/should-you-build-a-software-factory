<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { computed, onUnmounted, ref, watch } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/** The night of 20 August 2026 and the later pulld fix. */
const night: { time: string, title: string, detail: string, owner: Owner, mono?: boolean }[] = [
  { time: '20:58', title: 'allowed_owners: nuxt', detail: 'v1 · whole org on my personal token', owner: 'human', mono: true },
  { time: '22:51', title: 'Hugo', detail: 'Nuxt team, on Discord', owner: 'neutral' },
  { time: '20 Aug · v1', title: 'Rate limits + App quarantine', detail: 'Default writes off per repo', owner: 'human' },
  { time: 'Later · pulld', title: 'Scoped OIDC + workflow allowlist', detail: 'No personal token on the host', owner: 'factory' },
]

/** The factory's work between the two times, drawn as cells rising in density. */
const burst = [1, 2, 3, 4, 4, 4, 3]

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
  <div class="rogue">
    <div class="stage-left">
      <!-- Click 0: calm config diff -->
      <div v-if="!showFlood" class="config-card deck-panel deck-rise">
        <div class="config-bar">
          <span class="deck-eyebrow">harlan-github-agent.yml · v1</span>
          <DeckChip owner="human" mono>
            20:58
          </DeckChip>
        </div>
        <pre class="config-code"><code>github:
  allowed_owners:
    - harlan-zw
<span class="added">  + - nuxt</span></code></pre>
        <p class="deck-label">
          v1 watching <code class="mono-inline">nuxt/*</code> on my personal GitHub token.
        </p>
      </div>

      <!-- Click 1-2: runaway triage feed (+ Hugo Discord overlay on click 2) -->
      <div v-else-if="!showLimits" class="flood-wrap">
        <div class="flood deck-panel" :data-frozen="showHugo || undefined" aria-label="Runaway agent triaging pull requests across the Nuxt organisation">
          <header class="flood-head">
            <span class="flood-status" data-owner="factory">
              <span class="cell deck-tex" aria-hidden="true" />
              harlan-github-agent · nuxt/*
            </span>
            <span class="flood-count deck-fig">
              {{ triageCount }} <small>triages</small>
            </span>
          </header>
          <ul class="flood-list">
            <li v-for="row in streamed" :key="row.seq" class="flood-row">
              <span class="row-num">#{{ row.num }}</span>
              <span class="row-title">{{ row.title }}</span>
              <DeckChip owner="factory" mono class="row-chip">
                {{ row.action }}
              </DeckChip>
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

      <!-- Click 3: instant hand-drawn joke: two thumbs up + WOW! for adding rate limits -->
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
          <path d="M 78 162 Q 215 148, 340 165 T 582 156" fill="none" stroke="#00a800" stroke-width="10" stroke-linecap="round" />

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
          <path d="M 398 345 L 434 388 L 500 282" fill="none" stroke="#00a800" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Scrawled caption -->
          <text x="440" y="505" text-anchor="middle" class="paint-sub">problem solved :)</text>
        </svg>
      </div>
    </div>

    <ol class="night" aria-label="20 August 2026">
      <li class="deck-label date deck-fade">
        20 Aug 2026 · v1
      </li>
      <li class="moment deck-rise" :data-owner="night[0]!.owner" :style="{ '--i': 1 }">
        <DeckChip :owner="night[0]!.owner" mono>
          {{ night[0]!.time }}
        </DeckChip>
        <strong :class="{ mono: night[0]!.mono }">{{ night[0]!.title }}</strong>
        <span class="deck-label">{{ night[0]!.detail }}</span>
      </li>
      <li v-if="showFlood" class="burst" aria-label="The factory works across the org" data-owner="factory">
        <span v-for="(d, index) in burst" :key="index" class="cell deck-tex deck-rise" :data-d="d < 4 ? d : undefined" :style="{ '--i': index * 0.15 }" />
      </li>
      <li v-if="showHugo" class="moment deck-rise" :data-owner="night[1]!.owner">
        <DeckChip :owner="night[1]!.owner" mono>
          {{ night[1]!.time }}
        </DeckChip>
        <strong>{{ night[1]!.title }}</strong>
        <span class="deck-label">{{ night[1]!.detail }}</span>
      </li>
      <li v-if="showLimits" class="moment deck-rise" :data-owner="night[2]!.owner">
        <DeckChip :owner="night[2]!.owner" mono>
          {{ night[2]!.time }}
        </DeckChip>
        <strong>{{ night[2]!.title }}</strong>
        <span class="deck-label">{{ night[2]!.detail }}</span>
      </li>
      <li v-if="showLimits" class="moment deck-rise" :data-owner="night[3]!.owner" :style="{ '--i': 0.5 }">
        <DeckChip :owner="night[3]!.owner" mono>
          {{ night[3]!.time }}
        </DeckChip>
        <strong>{{ night[3]!.title }}</strong>
        <span class="deck-label">{{ night[3]!.detail }}</span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.rogue {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 480px;
  align-items: center;
  gap: var(--deck-s-7);
  height: 100%;
}

.stage-left {
  position: relative;
  display: grid;
  align-items: center;
  height: 100%;
  min-width: 0;
}

.config-card {
  display: grid;
  gap: var(--deck-s-5);
  padding: var(--deck-s-7);
}

.config-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.config-code {
  margin: 0;
  padding: var(--deck-s-5);
  border: 1px solid var(--ui-border);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-lead);
  line-height: 1.45;
}

.config-code .added {
  display: inline-block;
  width: 100%;
  padding-inline: var(--deck-s-2);
  background: color-mix(in oklab, var(--deck-human) 16%, transparent);
  color: var(--deck-human);
  font-weight: 600;
}

.mono-inline {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
}

.flood-wrap {
  position: relative;
  display: grid;
  align-items: center;
  height: 100%;
}

.flood {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: var(--deck-s-4);
  height: 760px;
  padding: var(--deck-s-5) var(--deck-s-6);
  overflow: hidden;
  transition: opacity 0.35s var(--deck-ease), filter 0.35s var(--deck-ease);
}

.flood[data-frozen] {
  opacity: 0.22;
  filter: blur(2px);
}

.flood-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-4);
  padding-bottom: var(--deck-s-3);
  border-bottom: 1px solid var(--ui-border);
}

.flood-status {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
}

.flood-status .cell {
  display: block;
  width: 24px;
  height: 24px;
}

.flood-count {
  color: var(--deck-factory);
  font-size: var(--deck-fs-card);
  line-height: 1;
}

.flood-count small {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 400;
}

.flood-list {
  display: grid;
  align-content: start;
  gap: var(--deck-s-2);
  margin: 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
}

.flood-row {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--deck-s-3);
  padding: var(--deck-s-2) var(--deck-s-3);
  border: 1px solid color-mix(in oklab, var(--deck-factory) 30%, var(--ui-border));
  border-radius: var(--deck-radius-chip);
  background: color-mix(in oklab, var(--deck-factory) 7%, var(--ui-bg));
  font-size: var(--deck-fs-meta);
  animation: flood-in 0.16s var(--deck-ease) both;
}

@keyframes flood-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.row-num {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-weight: 600;
}

.row-title {
  color: var(--ui-text-highlighted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-chip {
  font-size: var(--deck-fs-caption);
}

.hugo-overlay {
  position: absolute;
  inset: 0;
  display: grid;
  align-items: center;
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
  max-height: 100%;
  border: 2px solid var(--deck-human);
  border-radius: var(--deck-radius);
}

/* Click 3: clean hand-drawn MS Paint-style doodle card (no window chrome) */
.doodle-card {
  display: grid;
  place-items: center;
  height: 740px;
  padding: var(--deck-s-5);
  border: 1px solid var(--ui-border-accented);
  border-radius: var(--deck-radius);
  background: #cfc9be;
  overflow: hidden;
}

.paint-svg {
  width: 100%;
  height: 100%;
}

.paint-h1 {
  fill: #111111;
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
  fill: #1d4ed8;
  font-family: 'Comic Sans MS', 'Chalkboard SE', 'Segoe Print', cursive, sans-serif;
  font-size: 46px;
  font-weight: 700;
}

.night {
  display: grid;
  gap: var(--deck-s-3);
}

.date {
  margin-bottom: var(--deck-s-1);
}

.moment {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-1);
  padding-left: var(--deck-s-4);
  border-left: 2px solid var(--tone);
}

.moment strong {
  margin-top: var(--deck-s-1);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-weight: var(--wght-title);
  line-height: 1.12;
}

.moment[data-owner='human'] strong,
.moment[data-owner='factory'] strong {
  color: var(--tone);
}

.moment strong.mono {
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  font-weight: 500;
}

/* The factory between my two decisions: one column of cells, getting denser. */
.burst {
  display: grid;
  grid-auto-flow: column;
  justify-content: start;
  gap: var(--deck-s-1);
  padding-left: var(--deck-s-4);
}

.burst .cell {
  display: block;
  width: 36px;
  height: 36px;
}
</style>
