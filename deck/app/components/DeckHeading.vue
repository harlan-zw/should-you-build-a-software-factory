<script setup lang="ts">
const { size = 'lg' } = defineProps<{ size?: 'xl' | 'lg' | 'md' }>()
</script>

<template>
  <div class="deck-head">
    <h1 class="deck-title" :data-size="size">
      <slot />
    </h1>
    <p v-if="$slots.sub" class="deck-sub">
      <slot name="sub" />
    </p>
  </div>
</template>
