<script setup lang="ts">
import { domAnimation, LazyMotion, MotionConfig } from 'motion-v'
import { useHead } from 'nuxt/app'
import { ConfigProvider } from 'reka-ui'
import { useId } from 'vue'
import { NuxtPage, UApp } from '#components'
import { slides } from '#deck/manifest'

const useIdFunction = () => useId()

useHead({
  htmlAttrs: { lang: 'en', class: 'dark' },
  title: slides[0]?.title ?? 'Should You Build a Software Factory?',
  link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
})
</script>

<template>
  <ConfigProvider :use-id="useIdFunction">
    <LazyMotion :features="domAnimation">
      <MotionConfig reduced-motion="user">
        <UApp :toaster="null">
          <NuxtPage />
        </UApp>
      </MotionConfig>
    </LazyMotion>
  </ConfigProvider>
</template>
