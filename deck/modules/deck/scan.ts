import { parse as parseSfc } from '@vue/compiler-sfc'
import { booleanValue, findObjectCalls, getObjectValue, numberValue, parseStaticModule, stringValue } from './static-ast'

export type SlideLayout = 'default' | 'hero' | 'center'
export type Loop = 'code' | 'review' | 'close-off' | 'monitor' | 'outer' | 'factory'
const LOOPS = new Set<Loop>(['code', 'review', 'close-off', 'monitor', 'outer', 'factory'])

export interface SlideMeta {
  /** Stable id from the file name, e.g. `010-title`. */
  id: string
  /** 1-based position after sorting by file name. */
  index: number
  file: string
  title: string
  layout: SlideLayout
  /** Chapter label shown in the footer and presenter, from `defineSlide`. */
  chapter?: string
  /** Which loop this slide lives in. Drives the mini loop map in the footer. */
  loop?: Loop
  /** Speaker notes, markdown. */
  notes: string
  /** Number of click steps in the template (`DeckClick` occurrences). */
  clicks: number
  /** Cut candidate: dimmed on stage and in overview during run-throughs. */
  optional?: boolean
}

export type ScanResult
  = | { _tag: 'Ok', meta: Omit<SlideMeta, 'index'> }
    | { _tag: 'Err', file: string, reason: string }

const LAYOUTS = new Set<SlideLayout>(['default', 'hero', 'center'])
/** Components that consume a click step. Keep in sync with useDeckClick callers. */
const CLICK_TAGS = new Set(['DeckClick', 'DeckItch', 'DeckFix'])

/** Pure: source in, metadata out. No filesystem. */
export function scanSlideSource(file: string, source: string): ScanResult {
  const id = file.replace(/^.*\//, '').replace(/\.vue$/, '')
  const { descriptor, errors } = parseSfc(source, { filename: file })
  if (errors.length > 0)
    return { _tag: 'Err', file, reason: errors.map(e => e.message).join('; ') }

  const script = descriptor.scriptSetup?.content ?? ''
  const parsed = parseStaticModule(script, `${file}.ts`)
  if (parsed._tag === 'Err')
    return { _tag: 'Err', file, reason: parsed.reason }

  const calls = findObjectCalls(parsed.program, 'defineSlide')
  if (calls.length > 1)
    return { _tag: 'Err', file, reason: 'more than one defineSlide call' }
  const def = calls[0]

  const title = def ? stringValue(getObjectValue(def, 'title')) : undefined
  if (!title)
    return { _tag: 'Err', file, reason: 'defineSlide({ title }) is required and must be a static string' }

  const layoutRaw = def ? stringValue(getObjectValue(def, 'layout')) : undefined
  const layout = layoutRaw ?? 'default'
  if (!LAYOUTS.has(layout as SlideLayout))
    return { _tag: 'Err', file, reason: `unknown layout "${layout}"` }

  const notes = (def ? stringValue(getObjectValue(def, 'notes')) : undefined) ?? ''
  const chapter = def ? stringValue(getObjectValue(def, 'chapter')) : undefined
  const loopRaw = def ? stringValue(getObjectValue(def, 'loop')) : undefined
  if (loopRaw && !LOOPS.has(loopRaw as Loop))
    return { _tag: 'Err', file, reason: `unknown loop "${loopRaw}"` }
  const loop = loopRaw as Loop | undefined

  // An explicit `clicks` wins: needed when steps live inside a child component.
  const explicit = def ? numberValue(getObjectValue(def, 'clicks')) : undefined
  const clicks = explicit ?? countClicks(descriptor.template?.ast as TemplateNode | undefined)
  const optional = def ? booleanValue(getObjectValue(def, 'optional')) : undefined

  return { _tag: 'Ok', meta: { id, file, title, layout: layout as SlideLayout, chapter, loop, notes, clicks, ...(optional ? { optional } : {}) } }
}

interface TemplateNode { type: number, tag?: string, props?: Array<{ type: number, name: string, value?: { content?: string }, exp?: { content?: string }, arg?: { content?: string } }>, children?: TemplateNode[] }

/**
 * Click steps come from `<DeckClick>`, `<DeckItch>` and `<DeckFix>` in the template. An explicit `at="n"`
 * pins a step; otherwise each occurrence is the next step in document order.
 */
function countClicks(root: TemplateNode | undefined): number {
  if (!root)
    return 0
  let auto = 0
  let maxAt = 0
  const visit = (node: TemplateNode) => {
    if (node.type === 1 && CLICK_TAGS.has(node.tag ?? '')) {
      const at = node.props?.find(p => (p.type === 6 && p.name === 'at') || (p.type === 7 && p.name === 'bind' && p.arg?.content === 'at'))
      const raw = at?.type === 6 ? at.value?.content : at?.exp?.content
      const n = raw ? Number(raw) : Number.NaN
      if (Number.isFinite(n))
        maxAt = Math.max(maxAt, n)
      else
        auto += 1
    }
    for (const child of node.children ?? []) visit(child)
  }
  visit(root)
  return Math.max(auto, maxAt)
}
