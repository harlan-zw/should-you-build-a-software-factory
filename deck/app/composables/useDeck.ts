import type { DeckPosition } from '../../modules/deck/navigation'
import type { SlideMeta } from '../../modules/deck/scan'
import { useBroadcastChannel } from '@vueuse/core'
import { navigateTo, useRoute } from 'nuxt/app'
import { computed, provide, watch } from 'vue'
import { slides } from '#deck/manifest'
import { normalizeDeckPosition, parseChannelMessage, resolveDeckRoute } from '../../modules/deck/navigation'

export type { DeckPosition } from '../../modules/deck/navigation'

/**
 * One source of truth for "where are we": the route. `/:index?c=:click`.
 * Presenter and stage windows share position over a BroadcastChannel.
 */
export function useDeck(mode: 'stage' | 'presenter' = 'stage') {
  const route = useRoute()
  const total = slides.length

  const position = computed<DeckPosition>(() => normalizeDeckPosition({
    index: route.params.slide,
    click: route.query.c,
  }, total, index => slides[index - 1]!.clicks))

  const current = computed<SlideMeta>(() => slides[position.value.index - 1]!)
  const next = computed<SlideMeta | undefined>(() => slides[position.value.index])
  const prev = computed<SlideMeta | undefined>(() => slides[position.value.index - 2])

  const base = mode === 'presenter' ? '/presenter' : ''
  const channel = useBroadcastChannel({ name: 'deck' })

  function goto(target: DeckPosition, broadcast = true) {
    const { index, click } = normalizeDeckPosition(target, total, index => slides[index - 1]!.clicks)
    if (broadcast)
      channel.post({ _tag: 'goto', position: { index, click } })
    return navigateTo({ path: `${base}/${index}`, query: click > 0 ? { c: String(click) } : {} })
  }

  function forward() {
    const { index, click } = position.value
    if (click < current.value.clicks)
      return goto({ index, click: click + 1 })
    if (index < total)
      return goto({ index: index + 1, click: 0 })
  }

  function back() {
    const { index, click } = position.value
    if (click > 0)
      return goto({ index, click: click - 1 })
    if (index > 1)
      return goto({ index: index - 1, click: slides[index - 2]!.clicks })
  }

  /** Invalid routes redirect to the canonical position. */
  function normalize() {
    const decision = resolveDeckRoute({ index: route.params.slide, click: route.query.c }, total, index => slides[index - 1]!.clicks)
    if (decision._tag === 'Replace')
      return goto(decision.position, false)
  }

  watch(channel.data, (message) => {
    const parsed = parseChannelMessage(message)
    if (parsed._tag === 'Err')
      return
    const { message: gotoMessage } = parsed
    const { index, click } = gotoMessage.position
    if (index === position.value.index && click === position.value.click)
      return
    goto(gotoMessage.position, false)
  })

  const deck = { slides, total, position, current, next, prev, goto, forward, back, normalize }
  provide('deck:navigation', deck)
  return deck
}
