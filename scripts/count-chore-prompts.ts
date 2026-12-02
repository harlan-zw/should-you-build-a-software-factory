/**
 * Counts prompts that ask for each PR chore, split by agent tool, before or after the factory.
 * Reads the local mined prompt log (JSON lines with src, sid, ts, text, kind) and prints aggregates only.
 *
 * The unit is a typed prompt. A prompt counts once for a chore when any of its lines match,
 * after lines of pasted tool output are dropped. Only typed prompts count (kind "human"): slash
 * commands and automated or tool-started sessions are left out. A tool that logs the same prompt
 * twice (history file and session log) counts it once.
 *
 *   node --experimental-strip-types scripts/count-chore-prompts.ts ~/scratch/prompt-mining/raw.jsonl
 *   node --experimental-strip-types scripts/count-chore-prompts.ts ~/scratch/prompt-mining/raw.jsonl --rates
 *
 * `--rates` prints each chore per 1,000 typed prompts before and after the cutoff, overall and
 * for Codex alone. The source mix changes at the cutoff, so the Codex rates are the check.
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
  /** Failing CI and lint are one intent: make the checks pass. A prompt asking for both counts once. */
  { chore: 'fix CI or lint', match: /\b(?:ci|checks?|pipeline|actions?)\b[^.\n]{0,15}\b(?:fail|failing|broken|red)|\bfix (?:the )?(?:ci|checks)\b|\b(?:fix|run)\b[^.\n]{0,10}\b(?:lint|linting|eslint)\b/i },
  /** Nudging an agent that stopped: the whole line is just "continue" or the like. */
  { chore: 'nudge the agent', match: /^\s*(?:continue|keep going|go on|carry on|proceed|resume)\b[.!]?\s*$/i },
  { chore: 'watch CI', match: /\b(?:check|watch|wait for|monitor)\b[^.\n]{0,10}\b(?:ci|checks|pipeline|actions|the build)\b/i },
  { chore: 'push it up', match: /\b(?:push (?:it |this |them |that |your |the )?(?:up|changes)|commit (?:and|&|\/) ?push)\b|^\s*push\s*$/i },
  { chore: 'check Sentry', match: /\b(?:fix|check|pull|look at)\b[^.\n]{0,20}\bsentry\b|\bsentry\b[^.\n]{0,20}\b(?:issues|errors)\b/i },
  { chore: 'ask what next', match: /\bwhat(?:'?s| is| are)? (?:next|left|remaining)\b|\bwhat (?:else|now)\b|\bnext steps?\b|\banything else\b/i },
  /** Closing the loop on a task. "finish off X" is left out: it asks for real work, not a wrap-up. */
  { chore: 'close it off', match: /\b(?:close (?:it |this |things |everything )?off|wrap (?:it |this |things |everything )?up)\b|\bfollow[ -]?ups?\b[^.\n]{0,20}\bclose\b/i },
  /** A design pass is a Skill too, so typed requests and its slash command both count. */
  { chore: 'design pass', match: /nuxt[- ]frontend[- ]design|frontend[- ]design (?:skill|pass)|(?:^|\s)\/(?:nuxt-)?frontend-design\b/i, slash: true },
  { chore: 'design review', match: /nuxt[- ]frontend[- ]review|(?:^|\s)\/(?:nuxt-)?frontend-review\b/i, slash: true },
  { chore: 'call it ugly', match: /\bugly\b/i },
  { chore: 'humanize copy', match: /\bhumani[sz]e\b|im-part-human|part[- ]human/i, slash: true },
  { chore: 'no em dashes', match: /\bem[- ]?dash/i },
  /** A check-in is a Skill I ran by hand, so its slash command counts too. */
  { chore: 'run a check-in', match: /(?:^|\s|[$/])(?:daily|sentry|notification)-checkin\b/i, slash: true },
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

export type Window = 'before' | 'after'

/** True when a prompt counts: typed by hand, on the given side of the cutoff. */
export function inWindow(prompt: Prompt, window: Window = 'before'): boolean {
  const side = window === 'before' ? prompt.ts < factoryCutoff : prompt.ts >= factoryCutoff
  return side && prompt.kind === 'human'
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
export function countChores(prompts: Prompt[], window: Window = 'before') {
  const rows = chores.map(({ chore }) => ({ chore, total: 0, byTool: {} as Record<string, number> }))
  const firstByTool: Record<string, string> = {}
  const promptsByTool: Record<string, number> = {}
  const kept = dropToolDuplicates(prompts.filter(prompt => inWindow(prompt, window)))
  const commands = dropToolDuplicates(prompts.filter(prompt => prompt.kind === 'slash' && inWindow({ ...prompt, kind: 'human' }, window)))
  for (const prompt of kept) {
    const tool = toolOf(prompt.src)
    promptsByTool[tool] = (promptsByTool[tool] ?? 0) + 1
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
  // Slash commands count only for chores that run a Skill; the prompt totals stay typed prompts.
  for (const prompt of commands) {
    const tool = toolOf(prompt.src)
    chores.forEach((chore, index) => {
      if (!('slash' in chore) || !typedLines(prompt.text).some(line => chore.match.test(line)))
        return
      const row = rows[index]!
      row.total++
      row.byTool[tool] = (row.byTool[tool] ?? 0) + 1
    })
  }
  return { window, cutoff: factoryCutoff, prompts: kept.length, promptsByTool, firstByTool, rows }
}

/** One decimal per 1,000 prompts. A tool with no prompts in a window has no rate. */
function per1000(count: number, prompts: number | undefined): number | null {
  return prompts ? Math.round(count / prompts * 10_000) / 10 : null
}

/** Each chore per 1,000 typed prompts, before and after the cutoff, overall and for Codex alone. */
export function choreRates(prompts: Prompt[]) {
  const before = countChores(prompts, 'before')
  const after = countChores(prompts, 'after')
  return {
    cutoff: factoryCutoff,
    prompts: { before: before.prompts, after: after.prompts, codexBefore: before.promptsByTool.codex ?? 0, codexAfter: after.promptsByTool.codex ?? 0 },
    rows: before.rows.map((row, index) => {
      const later = after.rows[index]!
      return {
        chore: row.chore,
        before: per1000(row.total, before.prompts),
        after: per1000(later.total, after.prompts),
        codexBefore: per1000(row.byTool.codex ?? 0, before.promptsByTool.codex),
        codexAfter: per1000(later.byTool.codex ?? 0, after.promptsByTool.codex),
        counts: { before: row.total, after: later.total },
      }
    }),
  }
}

function main() {
  const path = process.argv[2]
  if (!path)
    throw new Error('Pass the path to the mined prompt log (JSON lines)')
  const prompts = readFileSync(path, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line) as Prompt)
  console.log(JSON.stringify(process.argv.includes('--rates') ? choreRates(prompts) : countChores(prompts), null, 2))
}

if (import.meta.url === `file://${process.argv[1]}`)
  main()
