<script setup lang="ts">
/** A real screenshot in a slim window frame. The bar names where it came from. */
const { src, alt, width, height, url } = defineProps<{
  src: string
  alt: string
  width: number
  height: number
  url?: string
}>()
</script>

<template>
  <figure class="shot">
    <div class="shot-frame deck-panel">
      <div v-if="url" class="shot-bar">
        <UIcon name="i-lucide-lock" class="size-[18px] shrink-0" aria-hidden="true" />
        <span>{{ url }}</span>
      </div>
      <div class="shot-body">
        <img :src :alt :width :height>
        <slot />
      </div>
    </div>
    <figcaption v-if="$slots.caption" class="shot-caption">
      <slot name="caption" />
    </figcaption>
  </figure>
</template>

<style scoped>
.shot {
  min-width: 0;
  margin: 0;
}

.shot-frame {
  overflow: hidden;
}

.shot-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 22px;
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1;
}

.shot-body {
  position: relative;
}

.shot-body img {
  display: block;
  width: 100%;
  height: auto;
}

.shot-caption {
  margin-top: 18px;
}
</style>
