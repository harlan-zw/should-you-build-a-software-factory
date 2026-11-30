<script setup lang="ts">
import type { Question } from '../../shared/room'
import { computed } from 'vue'
import { useRuntimeConfig } from '#imports'
import { useRoom } from '~/composables/useRoom'

/**
 * QR code for the room console. Full size shows the address and a live
 * head count; `corner` is the small chip that sits top right on a slide.
 */
const { size = 360, open, corner = false } = defineProps<{
  size?: number
  open?: Question
  corner?: boolean
}>()

const raw = useRuntimeConfig().public.roomUrl
const url = /^https?:\/\//i.test(raw) && URL.canParse(raw) ? new URL(raw) : null
const qrSrc = '/room-qr.svg'

const { state, stageError } = useRoom(() => open)
const count = computed(() => state.value?.summary.count ?? null)
</script>

<template>
  <a v-if="url && corner" :href="url.href" target="_blank" rel="noopener noreferrer" class="corner deck-panel">
    <span class="corner-code">
      <img :src="qrSrc" :alt="`QR code for ${url.href}`" width="132" height="132">
    </span>
    <span class="corner-text">
      <strong>Split my budget</strong>
      <span>{{ url.host }}</span>
    </span>
  </a>
  <div v-else-if="url" class="room-qr">
    <a :href="url.href" target="_blank" rel="noopener noreferrer" class="code" :aria-label="`Open ${url.host}${url.pathname}`">
      <img :src="qrSrc" :alt="`QR code for ${url.href}`" :width="size" :height="size" :style="{ width: `${size}px`, height: `${size}px` }">
    </a>
    <span class="address">{{ url.host }}{{ url.pathname }}</span>
    <p class="deck-label" aria-live="polite">
      <b class="deck-num count">{{ count ?? '–' }}</b> in the room
    </p>
    <p v-if="stageError" class="warn">
      {{ stageError }}
    </p>
  </div>
</template>

<style scoped>
.room-qr {
  display: grid;
  justify-items: start;
  gap: 24px;
}

.code {
  display: block;
  padding: 28px;
  border-radius: var(--deck-radius);
  /* A QR code needs a white quiet zone on any theme. */
  background: white;
  box-shadow: 0 0 0 10px color-mix(in oklab, var(--deck-human) 30%, transparent);
}

.code img {
  display: block;
  filter: invert(1);
}

.address {
  color: var(--deck-factory);
  font-family: var(--font-mono);
  font-size: 34px;
  line-height: 1.2;
}

.count {
  color: var(--deck-human);
  font-size: var(--deck-fs-stat);
  vertical-align: -0.12em;
  margin-right: 8px;
}

.warn {
  color: var(--deck-fail);
  font-family: var(--font-mono);
  font-size: 20px;
}

/* Corner chip: matches SydneyFeedbackQr. */
.corner {
  position: absolute;
  top: -8px;
  right: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 12px 24px 12px 12px;
  text-decoration: none;
}

.corner-code {
  padding: 8px;
  border-radius: 12px;
  /* A QR code needs a white quiet zone on any theme. */
  background: white;
}

.corner-code img {
  display: block;
  width: 132px;
  height: 132px;
  filter: invert(1);
}

.corner-text {
  display: grid;
  gap: 4px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1.2;
}

.corner-text strong {
  color: var(--deck-human);
  font-family: var(--font-sans);
  font-size: 28px;
}
</style>
