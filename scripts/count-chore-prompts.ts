/**
 * Counts pre-factory prompts that ask for each PR chore, split by agent tool.
 * Reads the local mined prompt log (JSON lines with src, sid, ts, text, kind) and prints aggregates only.
 *
 * The unit is a typed prompt. A prompt counts once for a chore when any of its lines match,
 * after lines of pasted tool output are dropped. Only typed prompts count (kind "human"): slash
 * commands and automated or tool-started sessions are left out. A tool that logs the same prompt
 * twice (history file and session log) counts it once.
 *
 *   node --experimental-strip-types scripts/count-chore-prompts.ts ~/scratch/prompt-mining/raw.jsonl
 */
import { readFileSync } from 'node:fs'
import process from 'node:process'

interface Prompt { src: string, sid: string, ts: string, text: string, kind: string }

export const factoryCutoff = '2026-08-15'

/** Two copies of one prompt from two logs of the same tool land within this window. */
const duplicateWindowMs = 10 * 60_000

/** Lines that are pasted tool output (lint, build and stack traces), not something I typed. */
const pastedOutput = /^\s*\d+:\d+\s+(?:error|warning)|^\s*(?:error|err!|✗|×|warning)\b|required action:|^\s*at\s/i

export const chores = [
  { chore: 'make a PR', match: /\b(?:make|open|create|raise|submit)\b[^.\n]{0,10}\b(?:a )?pr\b|\buse my pr skill\b|^pr$/i },
  { chore: 'adversarial review', match: /\b(?:adversarial|adverisal|adversial|adverserial)\b|\breview (?:this|the|that) pr\b/i },
  { chore: 'rebase and fix conflicts', match: /\b(?:rebase|merge conflicts?|resolve (?:the )?conflicts?|fix (?:the )?conflicts?)\b/i },
  { chore: 'failing CI', match: /\b(?:ci|checks?|pipeline|actions?)\b[^.\n]{0,15}\b(?:fail|failing|broken|red)|\bfix (?:the )?(?:ci|checks)\b/i },
  { chore: 'fix lint', match: /\b(?:fix|run)\b[^.\n]{0,10}\b(?:lint|linting|eslint)\b/i },
  { chore: 'address review comments', match: /\b(?:fix|address|resolve|handle|action|apply)\b[^.\n]{0,30}\b(?:comments|coderabbit|code ?rabbit\w*|review comments?)\b|\bcomments? (?:on|in|left on) (?:the |this |that |both )?(?:pr|<url>|https?:)/i },
] as const

/** Groups a log source into the agent tool that wrote it. */
export function toolOf(src: string): string {
  if (src.startsWith('claude'))
    return 'claudeCode'
  if (src.startsWith('codex'))
    return 'codex'
  if (src.startsWith('gemini'))
    return 'geminiCli'
  return src
}

/** True when a prompt counts: typed by hand before the cutoff. */
export function inWindow(prompt: Prompt): boolean {
  return prompt.ts < factoryCutoff && prompt.kind === 'human'
}

/** The non-empty lines of a prompt, without pasted tool output. */
export function typedLines(text: string): string[] {
  return text.split('\n').filter(line => line && !pastedOutput.test(line))
}

/**
 * Drops the second copy of a prompt that one tool logged in two places: same tool, same session,
 * same text, a different source, within ten minutes. Session logs win over history files.
 */
export function dropToolDuplicates(prompts: Prompt[]): Prompt[] {
  const ordered = [...prompts].sort((a, b) => Number(a.src.endsWith('history')) - Number(b.src.endsWith('history')) || a.ts.localeCompare(b.ts))
  const seen = new Map<string, { src: string, at: number }[]>()
  return ordered.filter((prompt) => {
    const key = `${toolOf(prompt.src)}|${prompt.sid}|${prompt.text.trim().toLowerCase()}`
    const at = Date.parse(prompt.ts)
    const copies = seen.get(key) ?? []
    const duplicate = copies.some(copy => copy.src !== prompt.src && Math.abs(copy.at - at) < duplicateWindowMs)
    copies.push({ src: prompt.src, at })
    seen.set(key, copies)
    return !duplicate
  })
}

/** Counts prompts asking for each chore, per tool. A prompt can count for more than one chore. */
export function countChores(prompts: Prompt[]) {
  const rows = chores.map(({ chore }) => ({ chore, total: 0, byTool: {} as Record<string, number> }))
  const firstByTool: Record<string, string> = {}
  const kept = dropToolDuplicates(prompts.filter(inWindow))
  for (const prompt of kept) {
    const tool = toolOf(prompt.src)
    if (!firstByTool[tool] || prompt.ts < firstByTool[tool])
      firstByTool[tool] = prompt.ts
    const lines = typedLines(prompt.text)
    chores.forEach(({ match }, index) => {
      if (!lines.some(line => match.test(line)))
        return
      const row = rows[index]!
      row.total++
      row.byTool[tool] = (row.byTool[tool] ?? 0) + 1
    })
  }
  return { cutoff: factoryCutoff, prompts: kept.length, firstByTool, rows }
}

function main() {
  const path = process.argv[2]
  if (!path)
    throw new Error('Pass the path to the mined prompt log (JSON lines)')
  const prompts = readFileSync(path, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line) as Prompt)
  console.log(JSON.stringify(countChores(prompts), null, 2))
}

if (import.meta.url === `file://${process.argv[1]}`)
  main()
