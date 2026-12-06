<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineSlide } from '#imports'

const boardUrl = 'https://agent.harlanzw.com/'
const canEmbed = ref(false)
const loaded = ref(false)
const interactive = ref(true)

function isSameSiteBoard(loc: Location): boolean {
  return loc.protocol === 'https:' && (loc.hostname === 'harlanzw.com' || loc.hostname.endsWith('.harlanzw.com'))
}

function isOriginAllowed(origin: string, ancestors: string[]): boolean {
  if (ancestors.length === 0)
    return true
  return ancestors.some(entry => entry === '*' || entry === origin)
}

onMounted(async () => {
  // agent.harlanzw.com issues SameSite=Strict session cookies, so live framing only works on https://*.harlanzw.com.
  if (!isSameSiteBoard(window.location))
    return
  try {
    const health = await $fetch<{ live: boolean, frameAncestors: string[] }>('/api/board-health')
    if (health.live && isOriginAllowed(window.location.origin, health.frameAncestors))
      canEmbed.value = true
  }
  catch {
    // Offline or health endpoint unavailable: keep the crisp fallback screenshot.
  }
})

defineSlide({
  title: 'The board',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="factory" mono size="meta">
    Layer 2 · fleet board + Pulld Bridge
  </DeckChip>
  <DeckHeading size="md">
    The board
  </DeckHeading>
  <div class="board-wrap">
    <figure class="board deck-panel deck-rise">
      <div class="chrome">
        <a :href="boardUrl" target="_blank" rel="noopener noreferrer" class="url">
          agent.harlanzw.com
        </a>
        <div class="chrome-right">
          <span class="status" :data-live="(canEmbed && loaded) || undefined">
            <span class="dot" aria-hidden="true" />
            {{ canEmbed && loaded ? 'Live' : 'Snapshot' }}
          </span>
          <button
            v-if="canEmbed && loaded"
            type="button"
            class="interact"
            :data-on="interactive || undefined"
            @click="interactive = !interactive"
          >
            {{ interactive ? 'Lock nav' : 'Interact' }}
          </button>
        </div>
      </div>
      <div class="viewport">
        <img
          src="/sources/sydney/agent-board-2026-12-02.png"
          alt="The Harlan GitHub Agent board: filters for Review, Repair, Conflict resolution, Baseline, Triage and Issue work, plus Up next, Running and Done pull requests."
          width="1696"
          height="800"
          class="fallback"
        >
        <iframe
          v-if="canEmbed"
          :src="boardUrl"
          title="Live Harlan GitHub Agent board"
          allow="publickey-credentials-get 'src'"
          class="live-frame"
          :data-loaded="loaded || undefined"
          :data-interactive="interactive || undefined"
          @load="loaded = true"
        />
      </div>
    </figure>
    <p class="layer-strip deck-fade" :style="{ '--i': 0.6 }">
      <span><strong>Layer 2</strong> · <code>agent.harlanzw.com</code> fleet board + Pulld Bridge status</span>
      <span><strong>Layer 1</strong> · <code>pulld digest</code> ("Needs you" Issue) + Actions <code>[logs]</code></span>
    </p>
  </div>
</template>

<style scoped>
.board-wrap {
  display: grid;
  gap: var(--deck-s-3);
  width: 100%;
  margin-top: var(--deck-s-3);
}

.board {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  width: 100%;
  height: 690px;
  overflow: hidden;
  border-color: var(--ui-border-accented);
}

.layer-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.layer-strip strong {
  color: var(--deck-factory);
  font-weight: 600;
}

.layer-strip code {
  color: var(--ui-text-highlighted);
}

.chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-4);
  padding: 10px 18px;
  border-bottom: 1px solid var(--ui-border);
  background: color-mix(in oklab, var(--ui-bg) 88%, black);
  font-family: var(--font-mono);
  font-size: 16px;
}

.url {
  color: var(--ui-text-toned);
  text-decoration: none;
}

.url:hover {
  color: var(--ui-text-highlighted);
}

.chrome-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ui-text-dimmed);
  font-size: 14px;
}

.status[data-live] {
  color: #34d399;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: currentColor;
}

.interact {
  padding: 3px 10px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 6px;
  background: transparent;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 13px;
  cursor: pointer;
}

.interact[data-on] {
  border-color: var(--deck-factory);
  color: var(--ui-text-highlighted);
}

.viewport {
  position: relative;
  min-height: 0;
  overflow: hidden;
  background: var(--ui-bg);
}

.fallback {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
}

.live-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}

.live-frame[data-loaded] {
  opacity: 1;
}

.live-frame[data-interactive] {
  pointer-events: auto;
}
</style>
