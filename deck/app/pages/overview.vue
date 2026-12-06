<script setup lang="ts">
import { onKeyStroke } from '@vueuse/core'
import { navigateTo } from 'nuxt/app'
import { slides } from '#deck/manifest'

onKeyStroke(['o', 'Escape'], () => navigateTo('/1'))
</script>

<template>
  <div class="h-screen w-screen overflow-auto p-8 bg-default">
    <div class="grid grid-cols-4 gap-6">
      <div v-for="s in slides" :key="s.id" class="group relative" :class="s.optional ? 'opacity-45' : ''">
        <div inert aria-hidden="true" class="aspect-video rounded-xl overflow-hidden border border-default group-hover:border-accented" :class="s.optional ? 'border-dashed' : ''">
          <DeckStage>
            <DeckSlide :meta="s" :click="s.clicks" />
          </DeckStage>
        </div>
        <NuxtLink :to="`/${s.index}`" class="mt-2 block font-mono text-xs text-muted after:absolute after:inset-0">
          {{ s.index }} · {{ s.title }}<span v-if="s.optional" class="ml-2 text-dimmed">(optional)</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
