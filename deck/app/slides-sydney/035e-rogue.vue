<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { computed, onUnmounted, ref, watch } from 'vue'
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

/** The night of 20 August 2026. My two decisions are amber; Hugo's message has no owner. */
const night: { time: string, title: string, detail: string, owner: Owner, mono?: boolean }[] = [
  { time: '20:58', title: 'allowed_owners: nuxt', detail: 'The whole org, on my own token', owner: 'human', mono: true },
  { time: '22:51', title: 'Hugo', detail: 'Nuxt team, on Discord', owner: 'neutral' },
  { time: 'Then', title: 'Rate limits', detail: 'Added after his message', owner: 'human' },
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
  chapter: 'What went wrong',
  clicks: 3,
})
</script>

<template>
  <div class="rogue">
    <div class="stage-left">
      <!-- Click 0: calm config diff -->
      <div v-if="!showFlood" class="config-card deck-panel deck-rise">
        <div class="config-bar">
          <span class="deck-eyebrow">hogwild.toml</span>
          <DeckChip owner="human" mono>
            20:58
          </DeckChip>
        </div>
        <pre class="config-code"><code>allowed_owners:
  - harlan-zw
<span class="added">+ - nuxt</span></code></pre>
        <p class="deck-label">
          Watching <code class="mono-inline">nuxt/*</code> on my own GitHub token.
        </p>
      </div>

      <!-- Click 1+: accelerating runaway triage feed (freezes & dims when Hugo pops in at click 2) -->
      <div v-else class="flood-wrap">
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

        <!-- Click 2+: Hugo pops in over the frozen flood -->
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
    </div>

    <ol class="night" aria-label="20 August 2026">
      <li class="deck-label date deck-fade">
        20 Aug 2026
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
    </ol>
  </div>
</template>

<style scoped>
.rogue {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 440px;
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

.night {
  display: grid;
  gap: var(--deck-s-4);
}

.date {
  margin-bottom: var(--deck-s-2);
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
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1.1;
}

.moment[data-owner='human'] strong {
  color: var(--tone);
}

.moment strong.mono {
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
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
