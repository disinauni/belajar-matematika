/*
 * Disalin dari input-ekspresi/src/lib/tokenizer.ts (commit e9b1f5c) -- tiap
 * prototipe di repo ini berdiri sendiri tanpa paket bersama (presedan
 * rng.ts; keputusan Segmen C 2026-12-02). Perluasan: token "!" (faktorial postfix, kom.C21).
 */
import { type ParseError, parseError } from './errors.js'

export type Token =
  | { readonly kind: 'num'; readonly value: number }
  | { readonly kind: 'ident'; readonly name: string }
  | { readonly kind: 'op'; readonly op: '+' | '-' | '*' | '/' | '^' | '(' | ')' | '=' | '!' }

const SINGLE_CHAR_OPS: Record<string, Token> = {
  '+': { kind: 'op', op: '+' },
  '-': { kind: 'op', op: '-' },
  '*': { kind: 'op', op: '*' },
  '/': { kind: 'op', op: '/' },
  '^': { kind: 'op', op: '^' },
  '(': { kind: 'op', op: '(' },
  ')': { kind: 'op', op: ')' },
  '=': { kind: 'op', op: '=' },
  '!': { kind: 'op', op: '!' },
}

/** π dan · (kadang dipakai sebagai perkalian eksplisit) dinormalisasi sebelum tokenisasi utama. */
function normalize(raw: string): string {
  return raw.replace(/π/g, 'pi').replace(/·/g, '*')
}

export function tokenize(raw: string): Token[] | ParseError {
  const input = normalize(raw)
  const tokens: Token[] = []
  let i = 0

  while (i < input.length) {
    const ch = input[i]
    if (ch === undefined) break

    if (/\s/.test(ch)) {
      i++
      continue
    }

    if (ch in SINGLE_CHAR_OPS) {
      const tok = SINGLE_CHAR_OPS[ch]
      if (tok !== undefined) tokens.push(tok)
      i++
      continue
    }

    if (/[0-9.]/.test(ch)) {
      let j = i
      let seenDot = false
      while (j < input.length) {
        const c = input[j]
        if (c === '.') {
          if (seenDot) break
          seenDot = true
          j++
          continue
        }
        if (c !== undefined && /[0-9]/.test(c)) {
          j++
          continue
        }
        break
      }
      const numText = input.slice(i, j)
      const value = Number.parseFloat(numText)
      if (!Number.isFinite(value)) {
        return parseError(`Angka tidak valid: "${numText}".`)
      }
      tokens.push({ kind: 'num', value })
      i = j
      continue
    }

    if (/[a-zA-Z]/.test(ch)) {
      let j = i
      while (j < input.length) {
        const c = input[j]
        if (c !== undefined && /[a-zA-Z0-9]/.test(c)) {
          j++
          continue
        }
        break
      }
      tokens.push({ kind: 'ident', name: input.slice(i, j) })
      i = j
      continue
    }

    return parseError(`Karakter tidak dikenal: "${ch}" pada posisi ${i}.`)
  }

  return tokens
}
