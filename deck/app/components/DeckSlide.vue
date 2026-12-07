<script setup lang="ts">
import type { SlideMeta } from '../../modules/deck/scan'
import type { useLiveDeck } from '~/composables/useLiveDeck'
import { computed, defineAsyncComponent, inject, toRef } from 'vue'
import { slides } from '#deck/slides'
import { provideDeckClicks } from '~/composables/useDeckClicks'

const props = defineProps<{ meta: SlideMeta, click: number, footer?: boolean }>()

// The talk's length: spare slides after the close are not counted.
const total = slides.filter(s => s.meta.chapter !== 'Spare').length

const components = new Map(slides.map(s => [s.meta.id, defineAsyncComponent(s.component)]))
const Slide = computed(() => components.get(props.meta.id))

interface Act { name: string, first: number, last: number }

/** Consecutive slides that share a chapter form one act of the talk. */
const acts = slides.reduce<Act[]>((list, { meta }) => {
  // Spare slides sit after the close and are not part of the talk's progress.
  if (!meta.chapter || meta.chapter === 'Spare')
    return list
  const previous = list.at(-1)
  if (previous?.name === meta.chapter && previous.last === meta.index - 1)
    previous.last = meta.index
  else
    list.push({ name: meta.chapter, first: meta.index, last: meta.index })
  return list
}, [])

const act = computed(() => acts.find(a => props.meta.index >= a.first && props.meta.index <= a.last))

function progress(a: Act) {
  if (props.meta.index > a.last)
    return 1
  if (props.meta.index < a.first)
    return 0
  return (props.meta.index - a.first + 1) / (a.last - a.first + 1)
}

const liveQrSrc = '/live-qr.svg?v=2'
const live = inject<ReturnType<typeof useLiveDeck> | null>('deck:live', null)
const isSkylineSlide = computed(() => props.meta.id === '010-title' || props.meta.id === '080-close')
const isSectionSlide = computed(() => props.meta.id.endsWith('-section'))

provideDeckClicks(toRef(props, 'click'))
</script>

<template>
  <section class="deck-slide" :data-layout="meta.layout" :data-slide="meta.id" :data-optional="meta.optional || undefined">
    <div class="deck-body">
      <Slide v-if="Slide" :key="meta.id" />
    </div>
    <template v-if="footer && act && meta.layout !== 'hero'">
      <footer class="deck-footer" data-owner="factory">
        <span class="deck-footer-act"><DeckGate class="deck-footer-mark" />{{ act.name }}<span v-if="meta.optional" class="deck-opt-tag">optional</span></span>
        <ol class="deck-acts" :aria-label="`Part ${acts.indexOf(act) + 1} of ${acts.length}`">
          <li v-for="a in acts" :key="a.first" :style="{ flexGrow: a.last - a.first + 1 }" :data-current="a === act || undefined">
            <span class="deck-tex" :data-d="a === act ? 3 : 1" :style="{ transform: `scaleX(${progress(a)})` }" />
          </li>
        </ol>
        <DeckLiveCorner />
        <span class="deck-footer-num">{{ meta.index }} / {{ total }}</span>
      </footer>
      <NuxtLink
        to="/live"
        class="deck-corner-qr"
        :data-pulse="live?.pulsing.value || undefined"
        aria-label="Scan QR code to follow slides live and react"
      >
        <img :src="liveQrSrc" alt="QR code for live slides and reactions" width="88" height="88">
      </NuxtLink>
    </template>
    <DeckLiveCorner v-else-if="footer && !isSkylineSlide && !isSectionSlide" floating />
    <DeckLiveStage v-if="footer" :variant="isSkylineSlide ? 'skyline' : 'edge'" />
  </section>
</template>
