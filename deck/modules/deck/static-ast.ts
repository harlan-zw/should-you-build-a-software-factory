import { parseSync } from 'vite'

/**
 * Parser-agnostic static AST helpers. Mirrors harlan-nuxt's
 * nuxt-domain-events/src/build/static-ast.ts: oxc via vite, no runtime eval.
 */
export interface StaticAstNode { type: string, [key: string]: unknown }

export type ParseResult
  = | { _tag: 'Ok', program: StaticAstNode }
    | { _tag: 'Err', reason: string }

export function parseStaticModule(source: string, filename: string): ParseResult {
  const result = parseSync(filename, source, { lang: 'ts', sourceType: 'module' })
  if (result.errors.length > 0)
    return { _tag: 'Err', reason: result.errors.map(e => e.message).join('; ') }
  return { _tag: 'Ok', program: result.program as unknown as StaticAstNode }
}

export function findObjectCalls(root: StaticAstNode, calleeName: string): StaticAstNode[] {
  const calls: StaticAstNode[] = []
  walk(root, (node) => {
    if (node.type !== 'CallExpression')
      return
    const callee = unwrap(node.callee)
    if (!callee || callee.type !== 'Identifier' || callee.name !== calleeName)
      return
    const first = unwrap((node.arguments as unknown[])[0])
    if (first?.type === 'ObjectExpression')
      calls.push(first)
  })
  return calls
}

export function getObjectValue(object: StaticAstNode, key: string): StaticAstNode | undefined {
  for (const raw of object.properties as unknown[]) {
    const prop = unwrap(raw)
    if (!prop || (prop.type !== 'ObjectProperty' && prop.type !== 'Property'))
      continue
    const k = unwrap(prop.key)
    const name = k?.type === 'Identifier' ? (k.name as string) : k?.type === 'StringLiteral' || k?.type === 'Literal' ? String(k.value) : undefined
    if (name === key)
      return unwrap(prop.value)
  }
  return undefined
}

/** String from a string literal or a template literal with no expressions. */
export function stringValue(node: StaticAstNode | undefined): string | undefined {
  if (!node)
    return undefined
  if ((node.type === 'StringLiteral' || node.type === 'Literal') && typeof node.value === 'string')
    return node.value
  if (node.type === 'TemplateLiteral') {
    const exprs = node.expressions as unknown[]
    if (exprs.length > 0)
      return undefined
    const quasis = node.quasis as Array<{ value: { cooked?: string, raw: string } }>
    return quasis.map(q => q.value.cooked ?? q.value.raw).join('')
  }
  return undefined
}

export function numberValue(node: StaticAstNode | undefined): number | undefined {
  if (!node)
    return undefined
  if ((node.type === 'NumericLiteral' || node.type === 'Literal') && typeof node.value === 'number')
    return node.value
  return undefined
}

export function booleanValue(node: StaticAstNode | undefined): boolean | undefined {
  if (!node)
    return undefined
  if ((node.type === 'BooleanLiteral' || node.type === 'Literal') && typeof node.value === 'boolean')
    return node.value
  return undefined
}

function walk(input: unknown, visit: (node: StaticAstNode) => void): void {
  if (Array.isArray(input)) {
    for (const v of input) walk(v, visit)
    return
  }
  const node = unwrap(input)
  if (!node)
    return
  visit(node)
  for (const [key, value] of Object.entries(node)) {
    if (key === 'type' || key === 'start' || key === 'end')
      continue
    if (value && typeof value === 'object')
      walk(value, visit)
  }
}

function unwrap(input: unknown): StaticAstNode | undefined {
  let node = input as StaticAstNode | null | undefined
  while (node && typeof node === 'object' && typeof node.type === 'string') {
    if (node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression' || node.type === 'TSNonNullExpression' || node.type === 'ParenthesizedExpression') {
      node = node.expression as StaticAstNode
      continue
    }
    if (node.type === 'ChainExpression') {
      node = node.expression as StaticAstNode
      continue
    }
    return node
  }
  return undefined
}
