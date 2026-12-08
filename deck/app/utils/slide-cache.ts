import { defineAsyncComponent } from 'vue'
import { slides } from '#deck/slides'

export interface Act {
  name: string
  first: number
  last: number
}

/**
 * Module-scoped async slide cache with automatic retry on transient mobile Wi-Fi blips
 * so transitions never recreate wrappers or get permanently stuck on a failed chunk fetch.
 */
export const slideComponents = new Map(
  slides.map(s => [
    s.meta.id,
    defineAsyncComponent({
      loader: s.component,
      timeout: 12_000,
      onError(_error, retry, fail, attempts) {
        if (attempts <= 4) {
          setTimeout(retry, Math.min(800 * attempts, 3000))
        }
        else {
          fail()
        }
      },
    }),
  ]),
)

export const totalSlides = slides.filter(s => s.meta.chapter !== 'Spare').length

/** Consecutive slides that share a chapter form one act of the talk. */
export const slideActs = slides.reduce<Act[]>((list, { meta }) => {
  if (!meta.chapter || meta.chapter === 'Spare')
    return list
  const previous = list.at(-1)
  if (previous?.name === meta.chapter && previous.last === meta.index - 1)
    previous.last = meta.index
  else
    list.push({ name: meta.chapter, first: meta.index, last: meta.index })
  return list
}, [])
