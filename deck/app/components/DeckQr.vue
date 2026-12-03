<script setup lang="ts">
/**
 * A QR code with a real quiet zone: four modules of white on every side, so
 * phones scan it from the back of the room on any theme. The code itself is
 * drawn light-on-transparent by the server, so it is inverted here.
 */
const { src, alt, size = 360, href, invert = true } = defineProps<{
  src: string
  alt: string
  size?: number
  href?: string
  /** The server draws codes light on transparent. Pass false for a code already drawn dark. */
  invert?: boolean
}>()
</script>

<template>
  <component :is="href ? 'a' : 'span'" :href :target="href ? '_blank' : undefined" :rel="href ? 'noopener noreferrer' : undefined" class="qr" :data-invert="invert || undefined" :style="{ '--qr': `${size}px` }">
    <img :src :alt :width="size" :height="size">
  </component>
</template>

<style scoped>
.qr {
  display: block;
  flex: none;
  width: fit-content;
  /* Four modules of a 29-module code is about 14% of the code's width. */
  padding: calc(var(--qr) * 0.14);
  background: white;
}

.qr img {
  display: block;
  width: var(--qr);
  height: var(--qr);
}

.qr[data-invert] img {
  filter: invert(1);
}
</style>
