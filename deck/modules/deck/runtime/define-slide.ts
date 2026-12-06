import type { Loop, SlideLayout } from '../scan'

export interface SlideDefinition {
  title: string
  layout?: SlideLayout
  chapter?: string
  /** The loop this slide lives in; shows the mini loop map in the footer. */
  loop?: Loop
  /** Speaker notes. Static string or template literal without expressions. */
  notes?: string
  /** Override the scanned click count when steps live inside a child component. */
  clicks?: number
  /** Mark a slide as a cut candidate; dims it during rehearsal and in overview. */
  optional?: boolean
}

/**
 * Build-time macro read by the deck module's AST scan. At runtime it only
 * returns its argument so a slide can reuse its own metadata.
 */
export function defineSlide<T extends SlideDefinition>(definition: T): T {
  return definition
}
