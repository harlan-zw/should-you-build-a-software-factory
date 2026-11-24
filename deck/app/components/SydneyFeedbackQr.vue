<script setup lang="ts">
import { useRuntimeConfig } from '#imports'

const raw = useRuntimeConfig().public.feedbackUrl
const url = /^https?:\/\//i.test(raw) && URL.canParse(raw) ? new URL(raw) : null
const qrSrc = '/qr.svg'
</script>

<template>
  <a v-if="url" :href="url.href" target="_blank" rel="noopener noreferrer" class="qr deck-panel">
    <span class="qr-code">
      <img :src="qrSrc" :alt="`QR code for ${url.href}`" width="132" height="132">
    </span>
    <span class="qr-text">
      <strong>Send a fix</strong>
      <span>{{ url.hostname }}</span>
    </span>
  </a>
</template>

<style scoped>
.qr {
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

.qr-code {
  padding: 8px;
  border-radius: 12px;
  /* A QR code needs a white quiet zone on any theme. */
  background: white;
}

.qr-code img {
  display: block;
  width: 132px;
  height: 132px;
  filter: invert(1);
}

.qr-text {
  display: grid;
  gap: 4px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1.2;
}

.qr-text strong {
  color: var(--deck-human);
  font-family: var(--font-sans);
  font-size: 28px;
}
</style>
