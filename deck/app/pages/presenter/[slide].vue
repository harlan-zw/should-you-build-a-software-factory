<script setup lang="ts">
import { useIntervalFn } from '@vueuse/core'
import { computed, ref, watch } from 'vue'
import { REACTION_MAP } from '#shared/live'
import { useDeck } from '~/composables/useDeck'
import { useDeckKeys } from '~/composables/useDeckKeys'
import { useLiveDeck } from '~/composables/useLiveDeck'

const deck = useDeck('presenter')
const live = useLiveDeck({ mode: 'presenter' })
useDeckKeys(deck)
deck.normalize()

watch(deck.position, (pos) => {
  void live.broadcastSlide(pos.index, pos.click)
}, { immediate: true })

const totalReactions = computed(() =>
  Object.values(live.state.value.reactions).reduce((sum, n) => sum + n, 0),
)
const surge = computed(() => live.surge.value)
const surgeEmoji = computed(() => (surge.value.dominant ? REACTION_MAP[surge.value.dominant]?.emoji : ''))

const startedAt = ref<number | null>(null)
const now = ref(Date.now())
useIntervalFn(() => {
  now.value = Date.now()
}, 1000)
const elapsed = computed(() => {
  if (!startedAt.value)
    return '00:00'
  const s = Math.floor((now.value - startedAt.value) / 1000)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
})
function toggleTimer() {
  startedAt.value = startedAt.value ? null : Date.now()
}
</script>

<template>
  <div class="h-screen w-screen grid grid-cols-[3fr_2fr] grid-rows-[1fr_auto] gap-4 p-4 bg-default text-default">
    <div class="min-h-0 rounded-xl overflow-hidden border border-default">
      <DeckStage>
        <DeckSlide :meta="deck.current.value" :click="deck.position.value.click" />
      </DeckStage>
    </div>
    <div class="min-h-0 flex flex-col gap-4">
      <div class="h-56 rounded-xl overflow-hidden border border-default">
        <DeckStage>
          <DeckSlide v-if="deck.next.value" :meta="deck.next.value" :click="0" />
        </DeckStage>
      </div>
      <div class="flex-1 overflow-auto rounded-xl border border-default p-4 text-lg whitespace-pre-wrap leading-relaxed">
        {{ deck.current.value.notes || 'No notes.' }}
      </div>
    </div>
    <div class="col-span-2 flex items-center justify-between font-mono text-sm text-muted">
      <span>{{ deck.position.value.index }} / {{ deck.total }} · click {{ deck.position.value.click }} / {{ deck.current.value.clicks }} · {{ deck.current.value.chapter ?? '' }}</span>
      <span class="flex items-center gap-4">
        <span
          v-if="surge.level === 'surge' || surge.level === 'overload'"
          class="px-2 py-0.5 rounded-md border border-accented text-highlighted"
        >
          {{ surgeEmoji }} {{ surge.level === 'overload' ? 'OVERLOAD' : 'SURGE' }} ×{{ surge.count }}
        </span>
        <span :class="live.connected.value ? 'text-highlighted' : 'text-dimmed'">
          {{ live.connected.value ? '● Live' : '○ Offline' }} · {{ live.state.value.viewers }} phones · {{ totalReactions }} reactions
        </span>
        <button
          v-if="totalReactions > 0"
          class="px-2 py-0.5 rounded-md border border-default hover:border-accented text-toned hover:text-highlighted cursor-pointer"
          type="button"
          @click="live.resetReactions()"
        >
          reset reacts
        </button>
        <button class="text-highlighted tabular-nums" type="button" @click="toggleTimer">
          {{ elapsed }} · {{ startedAt ? 'stop' : 'start' }}
        </button>
      </span>
    </div>
  </div>
</template>
