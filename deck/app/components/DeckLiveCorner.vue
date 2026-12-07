<script setup lang="ts">
import type { useLiveDeck } from '~/composables/useLiveDeck'
import { computed, inject } from 'vue'
import { REACTIONS } from '#shared/live'

/**
 * Minimal bottom-corner live reactions tally (URL dropped to keep the footer uncluttered).
 * On floating hero slides without a footer, renders just the scannable 88x88 corner QR.
 */
const { floating = false } = defineProps<{
  /** Float independently in the bottom-right corner on hero slides without a footer. */
  floating?: boolean
}>()

const live = inject<ReturnType<typeof useLiveDeck> | null>('deck:live', null)
const liveQrSrc = '/live-qr.svg?v=2'

const topReactions = computed(() => {
  const counts = live?.state.value.reactions
  if (!counts)
    return []
  return REACTIONS
    .map(item => ({ ...item, count: counts[item.id] ?? 0 }))
    .filter(item => item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
})

const pulsing = computed(() => Boolean(live?.pulsing.value))
const surgeLevel = computed(() => live?.surge.value.level ?? 'calm')
</script>

<template>
  <div v-if="floating || topReactions.length" class="deck-live-corner" :class="{ floating }">
    <NuxtLink
      v-if="floating"
      to="/live"
      class="float-qr"
      :data-pulse="pulsing || undefined"
      aria-label="Scan QR code to follow slides live and react"
    >
      <img :src="liveQrSrc" alt="QR code for live slides and reactions" width="88" height="88" class="mini-qr">
    </NuxtLink>

    <NuxtLink
      v-else
      to="/live"
      class="badge"
      :data-pulse="pulsing || undefined"
      :data-surge="surgeLevel !== 'calm' ? surgeLevel : undefined"
      aria-label="Live audience reaction counts"
    >
      <span class="rx-strip" aria-label="Live reaction counts">
        <span v-for="rx in topReactions" :key="rx.id" class="rx-item" :data-pulse="pulsing || undefined">
          <span>{{ rx.emoji }}</span>
          <b>{{ rx.count }}</b>
        </span>
      </span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.deck-live-corner {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
}

.deck-live-corner.floating {
  position: absolute;
  right: 22px;
  bottom: 20px;
  z-index: 5;
}

.float-qr {
  display: block;
  width: 88px;
  height: 88px;
  padding: 4px;
  overflow: hidden;
  border: 1px solid var(--ui-border-accented);
  border-radius: 10px;
  background: #f4f4f5;
  box-shadow: var(--elevation-flat);
  transition: box-shadow 0.25s var(--deck-ease), transform 0.2s var(--deck-ease), border-color 0.25s var(--deck-ease);
}

.float-qr[data-pulse] {
  border-color: var(--deck-factory);
  box-shadow:
    0 0 0 3px color-mix(in oklab, var(--deck-factory) 45%, transparent),
    0 0 24px color-mix(in oklab, var(--deck-factory) 48%, transparent);
  transform: scale(1.04);
}

.mini-qr {
  display: block;
  width: 100%;
  height: 100%;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  background: color-mix(in oklab, var(--ui-bg-elevated) 78%, transparent);
  color: var(--ui-text-muted);
  text-decoration: none;
  line-height: 1;
  transition: border-color 0.25s var(--deck-ease), box-shadow 0.25s var(--deck-ease);
}

.badge[data-pulse] {
  border-color: color-mix(in oklab, var(--deck-factory) 68%, transparent);
  box-shadow: 0 0 18px color-mix(in oklab, var(--deck-factory) 26%, transparent);
}

.badge[data-surge='overload'] {
  border-color: var(--deck-human);
  box-shadow: 0 0 24px color-mix(in oklab, var(--deck-human) 34%, transparent);
}

.rx-strip {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 16px;
}

.rx-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--ui-text-highlighted);
  transition: transform 0.18s var(--deck-ease);
}

.rx-item[data-pulse] {
  transform: scale(1.12);
}

.rx-item b {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
</style>
