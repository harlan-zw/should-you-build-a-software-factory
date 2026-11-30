<script setup lang="ts">
import { computed, ref } from 'vue'
import { defineSlide, useRoute, useRuntimeConfig } from '#imports'

const config = useRuntimeConfig()
const route = useRoute()
const presenter = computed(() => route.path.startsWith('/presenter/'))
const boardUrl = computed(() => {
  const url = config.public.feedbackUrl
  return /^https?:\/\//i.test(url) && URL.canParse(url) ? new URL('/board/', url) : null
})
const showRecording = ref(false)
const videoFailed = ref(false)

defineSlide({
  title: 'Where did your issue get to?',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026. Kept for its visual.

Start the minute as the slide opens. Use the list or select one issue. Keep the suggestion text hidden.
0:00–0:05 · If the board is unavailable or empty, start the recorded MelbJS example.
0:05–0:25 · Point to one issue number and its status.
0:25–0:50 · Say who acts next. Point to a linked PR if one exists.
0:50–1:00 · Click the slide heading to return focus, then advance. Stop at one minute.

Say
Here's where the work is now. Submitted means it needs triage. Queued means the factory has work to pick up. A linked PR lets me see what changed. The status tells me who acts next.

If using the recording
Someone at MelbJS requested Papyrus. Issue eighty-seven led to PR one fourteen. That last shot is the site at the merge commit. If the clip fails, use the saved still to tell the same story.

Sources
https://ai-engineer.harlanzw.com/board/
https://github.com/harlan-zw/melbjs-clone/pull/114`,
})
</script>

<template>
  <DeckHeading size="md">
    Where did your issue get to?
  </DeckHeading>
  <div class="demo">
    <div v-if="boardUrl && !presenter && !showRecording" class="board deck-panel deck-rise">
      <div class="board-bar">
        <span class="live" aria-hidden="true" />
        <span>{{ boardUrl.host }}{{ boardUrl.pathname }}</span>
      </div>
      <iframe
        :src="boardUrl.href"
        title="Live Sydney submissions"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        class="min-h-0 w-full flex-1"
      />
    </div>
    <p v-else-if="presenter" class="m-auto text-[36px] text-toned">
      Live board on stage. Use the stage window to pick an issue or play the recorded example.
    </p>
    <video
      v-else-if="showRecording && !videoFailed"
      src="/sources/sydney/melbjs-demo.mp4"
      poster="/sources/sydney/melbjs-demo-poster.jpg"
      autoplay
      muted
      playsinline
      aria-label="Silent recording tracing the MelbJS Papyrus suggestion to merged PR 114"
      class="deck-panel mx-auto aspect-video h-full max-h-[640px]"
      @error="videoFailed = true"
    />
    <div v-else class="grid min-h-0 flex-1 grid-cols-[1fr_1.25fr] items-center gap-14">
      <div class="grid gap-6">
        <p class="text-[48px] font-semibold text-highlighted">
          “make all fonts papyrus”
        </p>
        <p class="deck-label">
          MelbJS issue #87 → merged PR #114
        </p>
        <img src="/sources/sydney/melbjs-merged-pr.png" alt="GitHub shows MelbJS PR 114 merged" width="1010" height="99" class="w-full rounded-lg">
      </div>
      <DeckShot src="/sources/sydney/melbjs-at-merge.png" alt="MelbJS site rendered from the merge commit for the Papyrus request" :width="1080" :height="670">
        <template #caption>
          <span class="deck-source">The site at the merge commit</span>
        </template>
      </DeckShot>
    </div>
    <div v-if="!presenter" class="flex flex-wrap gap-x-10 gap-y-2 text-[26px]">
      <a v-if="boardUrl" :href="boardUrl.href" target="_blank" rel="noopener noreferrer" class="deck-link">Open the Sydney board</a>
      <button
        v-if="boardUrl || !showRecording"
        type="button"
        :aria-pressed="showRecording"
        class="cursor-pointer text-toned underline underline-offset-8 hover:text-highlighted"
        @click="showRecording = !showRecording"
      >
        {{ showRecording ? 'Back to live board' : 'Play recorded MelbJS example' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 22px;
  min-height: 0;
  margin-top: 0 !important;
}

.board {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}

.board-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 22px;
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1;
}

.live {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--deck-pass);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--deck-pass) 25%, transparent);
}

@media (prefers-reduced-motion: no-preference) {
  .live {
    animation: live-pulse 2s ease-in-out infinite;
  }
}

@keyframes live-pulse {
  50% {
    box-shadow: 0 0 0 8px color-mix(in oklab, var(--deck-pass) 0%, transparent);
  }
}
</style>
