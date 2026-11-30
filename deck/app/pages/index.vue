<script setup lang="ts">
import { navigateTo, useRoute } from 'nuxt/app'

// Keep the query, so `/?roomKey=...` reaches the stage.
await navigateTo({ path: '/1', query: useRoute().query }, { replace: true })
</script>

<template>
  <div />
</template>
