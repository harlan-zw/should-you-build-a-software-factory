<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'

/**
 * A live same-origin page on stage. Clicking into the page moves keyboard focus
 * into the frame, so the deck's navigation keys are handed back to the deck.
 * Every other key stays with the page.
 */
const { src, label } = defineProps<{ src: string, label: string }>()

const deckKeys = new Set([' ', 'ArrowRight', 'ArrowDown', 'PageDown', 'ArrowLeft', 'ArrowUp', 'PageUp'])
const frame = useTemplateRef<HTMLIFrameElement>('frame')

function handBack(event: KeyboardEvent) {
  if (!deckKeys.has(event.key))
    return
  event.preventDefault()
  event.stopPropagation()
  // The deck reads keys on window and checks the target, so dispatch from an element.
  document.body.dispatchEvent(new KeyboardEvent('keydown', { key: event.key, bubbles: true, cancelable: true }))
}

/** Each load brings a new document, so the listener goes on again. The browser ignores a duplicate. */
function listen() {
  frame.value?.contentWindow?.addEventListener('keydown', handBack, { capture: true })
}

// A server-rendered frame can finish loading before hydration attaches `@load`.
onMounted(() => {
  if (frame.value?.contentDocument?.readyState === 'complete')
    listen()
})
</script>

<template>
  <div class="deck-frame deck-panel">
    <iframe ref="frame" :src :title="label" @load="listen" />
  </div>
</template>

<style scoped>
.deck-frame {
  overflow: hidden;
  min-height: 0;
}

.deck-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
