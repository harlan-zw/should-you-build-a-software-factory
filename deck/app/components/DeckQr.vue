<script setup lang="ts">
/**
 * A QR code with a real quiet zone: four modules of white on every side, so
 * phones scan it from the back of the room on any theme. The code itself is
 * drawn light-on-transparent by the server, so it is inverted here.
 */
const { src, alt, size = 360, href } = defineProps<{ src: string, alt: string, size?: number, href?: string }>()
</script>

<template>
  <component :is="href ? 'a' : 'span'" :href :target="href ? '_blank' : undefined" :rel="href ? 'noopener noreferrer' : undefined" class="qr" :style="{ '--qr': `${size}px` }">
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
  filter: invert(1);
}
</style>
