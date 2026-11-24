<script setup lang="ts">
import type { SlideMeta } from '../../modules/deck/scan'
import { computed, defineAsyncComponent, toRef } from 'vue'
import { slides } from '#deck/slides'
import { provideDeckClicks } from '~/composables/useDeckClicks'

const props = defineProps<{ meta: SlideMeta, click: number, footer?: boolean }>()

const total = slides.length

const components = new Map(slides.map(s => [s.meta.id, defineAsyncComponent(s.component)]))
const Slide = computed(() => components.get(props.meta.id))

provideDeckClicks(toRef(props, 'click'))
</script>

<template>
  <section class="deck-slide" :data-layout="meta.layout" :data-slide="meta.id">
    <div class="deck-body">
      <div class="deck-body">
        <Slide v-if="Slide" :key="meta.id" />
      </div>
    </div>
    <footer v-if="footer" class="deck-footer">
      <span>{{ meta.chapter ?? '' }}</span>
      <span />
      <span>{{ meta.index }}</span>
    </footer>
    <div v-if="footer" class="deck-progress" :style="{ width: `${(meta.index / total) * 100}%` }" />
  </section>
</template>
