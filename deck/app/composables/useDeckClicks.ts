import type { InjectionKey, Ref } from 'vue'
import { computed, inject, provide, ref } from 'vue'

interface ClickContext {
  click: Ref<number>
  /** Hands out the next auto step number in setup order (document order). */
  nextStep: () => number
}

const key: InjectionKey<ClickContext> = Symbol('deck-clicks')

export function provideDeckClicks(click: Ref<number>) {
  const counter = ref(0)
  provide(key, { click, nextStep: () => ++counter.value })
}

/** Used by `DeckClick`. `at` pins a step; otherwise the next auto step. */
export function useDeckClick(at?: number) {
  const ctx = inject(key, null)
  if (!ctx)
    return computed(() => true)
  const step = at ?? ctx.nextStep()
  return computed(() => ctx.click.value >= step)
}

/** The current click count of the enclosing slide, for components that step through state. */
export function useDeckClickCount() {
  const ctx = inject(key, null)
  return computed(() => ctx?.click.value ?? 0)
}
