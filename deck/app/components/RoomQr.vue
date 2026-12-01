<script setup lang="ts">
import type { Question } from '#shared/room'
import { computed } from 'vue'
import { useRuntimeConfig } from '#imports'
import { useRoom } from '~/composables/useRoom'

/**
 * QR code for the room console. Full size shows the address and a live
 * head count, one ink dot per phone; `corner` is the small chip that sits
 * top right on a slide.
 */
const { size = 360, open, corner = false, dots: showDots = true } = defineProps<{
  size?: number
  open?: Question
  corner?: boolean
  /** Draws one dot per phone under the count. Off where another dot field already shows the room. */
  dots?: boolean
}>()

/** Past this, the field stops growing and the number carries the rest. */
const MAX_DOTS = 240

const raw = useRuntimeConfig().public.roomUrl
const url = /^https?:\/\//i.test(raw) && URL.canParse(raw) ? new URL(raw) : null
const qrSrc = '/room-qr.svg'

const { state, stageError } = useRoom(() => open)
const count = computed(() => state.value?.summary.count ?? null)
const dots = computed(() => Math.min(count.value ?? 0, MAX_DOTS))
</script>

<template>
  <a v-if="url && corner" :href="url.href" target="_blank" rel="noopener noreferrer" class="deck-corner corner">
    <DeckQr :src="qrSrc" :alt="`QR code for ${url.href}`" :size="104" />
    <span class="corner-text">
      <strong>Where do you sit?</strong>
      <span>{{ url.host }}</span>
    </span>
  </a>
  <div v-else-if="url" class="room-qr">
    <DeckQr :src="qrSrc" :alt="`QR code for ${url.href}`" :size :href="url.href" />
    <span class="address">{{ url.host }}{{ url.pathname }}</span>
    <div class="head" aria-live="polite">
      <p class="deck-label">
        <b class="deck-fig count">{{ count ?? '–' }}</b> in the room
      </p>
      <span v-if="showDots && dots" class="field" aria-hidden="true" :style="{ maxWidth: `${Math.round(size * 1.28)}px` }">
        <i v-for="index in dots" :key="index" />
      </span>
    </div>
    <p v-if="stageError" class="warn">
      {{ stageError }}
    </p>
  </div>
</template>

<style scoped>
.room-qr {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-4);
}

.address {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
  line-height: 1.2;
}

.head {
  display: grid;
  gap: var(--deck-s-3);
}

.count {
  margin-right: var(--deck-s-1);
  font-size: var(--deck-fs-stat);
  vertical-align: -0.12em;
}

/* Room as pixels: one dot per phone, plain ink. The field never grows
   wider than the code and its quiet zone. */
.field {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.field i {
  width: 10px;
  height: 10px;
  background: var(--ui-text-highlighted);
}

.warn {
  color: var(--deck-fail);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.corner {
  display: flex;
  align-items: center;
  gap: var(--deck-s-4);
  padding: var(--deck-s-2) var(--deck-s-4) var(--deck-s-2) var(--deck-s-2);
  border: 1px solid var(--ui-border);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg);
  text-decoration: none;
}

.corner-text {
  display: grid;
  gap: 4px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  line-height: 1.2;
}

.corner-text strong {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
  font-weight: var(--wght-title);
}
</style>
