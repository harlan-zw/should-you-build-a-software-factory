<script setup lang="ts">
import { useRuntimeConfig } from '#imports'

const url = useRuntimeConfig().public.feedbackUrl
const qrSrc = '/qr.svg'
</script>

<template>
  <a v-if="/^https?:\/\//i.test(url)" :href="url" target="_blank" rel="noopener noreferrer" class="absolute top-0 right-0 z-10 flex items-center gap-4">
    <span class="text-[26px] text-toned">Send a fix</span>
    <span class="rounded-xl bg-white p-3">
      <img :src="qrSrc" :alt="`QR code for ${url}`" width="150" height="150" class="size-[150px] invert">
    </span>
  </a>
</template>
