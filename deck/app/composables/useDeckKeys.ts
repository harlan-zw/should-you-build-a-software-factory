import { onKeyStroke } from '@vueuse/core'
import { navigateTo } from 'nuxt/app'

interface Keyed {
  forward: () => unknown
  back: () => unknown
  position: { value: { index: number } }
}

/** Slidev muscle memory: space/→/↓ forward, ←/↑ back, o overview, p presenter, f fullscreen. */
/** Keys typed into a terminal, input, or editable area belong to it, not the deck. */
function typing(e: KeyboardEvent) {
  const el = e.target as HTMLElement | null
  return !!el?.closest('input, textarea, [contenteditable], .deck-terminal, .deck-code')
}

export function useDeckKeys(deck: Keyed) {
  onKeyStroke([' ', 'ArrowRight', 'ArrowDown', 'PageDown', 'j'], (e) => {
    if (typing(e))
      return
    e.preventDefault()
    deck.forward()
  })
  onKeyStroke(['ArrowLeft', 'ArrowUp', 'PageUp', 'k'], (e) => {
    if (typing(e))
      return
    e.preventDefault()
    deck.back()
  })
  onKeyStroke('o', (e) => {
    if (!typing(e))
      navigateTo('/overview')
  })
  onKeyStroke('p', (e) => {
    if (typing(e))
      return
    window.open(`/presenter/${deck.position.value.index}`, 'deck-presenter', 'width=1400,height=900')
  })
  onKeyStroke('f', (e) => {
    if (typing(e))
      return
    if (document.fullscreenElement)
      document.exitFullscreen()
    else
      document.documentElement.requestFullscreen()
  })
}
