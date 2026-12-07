import { defineAsyncComponent } from 'vue'
import { slides } from '#deck/slides'

export interface Act {
  name: string
  first: number
  last: number
}

/** Module-scoped async slide cache so transitions never recreate wrappers or flash blank. */
export const slideComponents = new Map(
  slides.map(s => [s.meta.id, defineAsyncComponent(s.component)]),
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
