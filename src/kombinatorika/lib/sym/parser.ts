/*
 * Disalin dari input-ekspresi/src/lib/parser.ts (commit e9b1f5c) -- tiap
 * prototipe di repo ini berdiri sendiri tanpa paket bersama (presedan
 * rng.ts; keputusan Segmen C 2026-12-02). Perluasan: faktorial postfix (parsePostfix), mengikat lebih kuat dari "^".
 */
import type { Equation, Expr, ParsedInput } from './ast.js'
import { isFnName } from './ast.js'
import { isParseError, type ParseError, parseError } from './errors.js'
import { tokenize, type Token } from './tokenizer.js'

/** Alias fungsi yang diterima sebagai ejaan panjang/varian umum. */
const FN_ALIASES: Record<string, string> = {
  arcsin: 'asin',
  arccos: 'acos',
  arctan: 'atan',
  log: 'log10',
}

class ParserFailure extends Error {}

/**
 * Perluasan kom.C22: dengan beberapa peubah satu huruf, siswa menulis
 * "4ab^3" -- tokenizer membaca "ab" sebagai SATU nama. Kalau opsi ini
 * diisi (daftar peubah satu huruf yang dikenal soal), identifier yang
 * bukan fungsi/konstanta dan SETIAP hurufnya peubah yang dikenal dipecah
 * jadi perkalian: ab -> a*b. Tanpa opsi, perilaku salinan tak berubah.
 */
export interface OpsiParse {
  readonly pecahPerkalian?: readonly string[]
}

class Cursor {
  private pos = 0
  private readonly tokens: Token[]
  constructor(
    tokens: readonly Token[],
    readonly opsi: OpsiParse = {},
  ) {
    this.tokens = [...tokens]
  }

  /** Sisipkan token di posisi kursor (dipakai pemecahan "ab" -> a b). */
  sisipkan(baru: readonly Token[]): void {
    this.tokens.splice(this.pos, 0, ...baru)
  }

  peek(): Token | undefined {
    return this.tokens[this.pos]
  }

  next(): Token {
    const tok = this.tokens[this.pos]
    if (tok === undefined) throw new ParserFailure('Ekspresi berakhir tiba-tiba (token habis).')
    this.pos++
    return tok
  }

  atEnd(): boolean {
    return this.pos >= this.tokens.length
  }
}

function startsFactor(tok: Token | undefined): boolean {
  if (tok === undefined) return false
  if (tok.kind === 'num' || tok.kind === 'ident') return true
  return tok.kind === 'op' && tok.op === '('
}

function expectOp(c: Cursor, op: '(' | ')'): void {
  const tok = c.next()
  if (tok.kind !== 'op' || tok.op !== op) {
    throw new ParserFailure(`Diharapkan "${op}", ditemukan token lain.`)
  }
}

function parseExpr(c: Cursor): Expr {
  let left = parseTerm(c)
  for (;;) {
    const tok = c.peek()
    if (tok !== undefined && tok.kind === 'op' && (tok.op === '+' || tok.op === '-')) {
      c.next()
      const right = parseTerm(c)
      left = { kind: 'binary', op: tok.op, left, right }
      continue
    }
    break
  }
  return left
}

function parseTerm(c: Cursor): Expr {
  let left = parseUnary(c)
  for (;;) {
    const tok = c.peek()
    if (tok !== undefined && tok.kind === 'op' && (tok.op === '*' || tok.op === '/')) {
      c.next()
      const right = parseUnary(c)
      left = { kind: 'binary', op: tok.op, left, right }
      continue
    }
    // perkalian implisit: "2x", "2(x+1)", "(x+2)(x+3)", "2sin(x)"
    if (startsFactor(tok)) {
      const right = parseUnary(c)
      left = { kind: 'binary', op: '*', left, right }
      continue
    }
    break
  }
  return left
}

function parseUnary(c: Cursor): Expr {
  const tok = c.peek()
  if (tok !== undefined && tok.kind === 'op' && tok.op === '-') {
    c.next()
    return { kind: 'unary', op: '-', arg: parseUnary(c) }
  }
  return parsePower(c)
}

function parsePostfix(c: Cursor): Expr {
  let base = parseAtom(c)
  const tok = c.peek()
  if (tok !== undefined && tok.kind === 'op' && tok.op === '!') {
    c.next()
    base = { kind: 'fact', arg: base }
    const lagi = c.peek()
    if (lagi !== undefined && lagi.kind === 'op' && lagi.op === '!') {
      throw new ParserFailure('Faktorial ganda "n!!" tidak didukung -- tulis (n!)! kalau memang itu maksudnya.')
    }
  }
  return base
}

/** Faktorial postfix mengikat lebih kuat dari "^": n!^2 = (n!)^2, 2n! = 2·(n!). */
function parsePower(c: Cursor): Expr {
  const base = parsePostfix(c)
  const tok = c.peek()
  if (tok !== undefined && tok.kind === 'op' && tok.op === '^') {
    c.next()
    const exponent = parseUnary(c) // right-assoc lewat rekursi parseUnary->parsePower
    return { kind: 'binary', op: '^', left: base, right: exponent }
  }
  return base
}

function parseAtom(c: Cursor): Expr {
  const tok = c.next()

  if (tok.kind === 'num') {
    return { kind: 'num', value: tok.value }
  }

  if (tok.kind === 'op' && tok.op === '(') {
    const inner = parseExpr(c)
    expectOp(c, ')')
    return inner
  }

  if (tok.kind === 'ident') {
    const canonical = FN_ALIASES[tok.name] ?? tok.name
    if (isFnName(canonical)) {
      const next = c.peek()
      if (next === undefined || next.kind !== 'op' || next.op !== '(') {
        throw new ParserFailure(`Fungsi "${tok.name}" harus diikuti tanda kurung, mis. "${tok.name}(x)".`)
      }
      c.next() // '('
      const arg = parseExpr(c)
      expectOp(c, ')')
      return { kind: 'call', fn: canonical, arg }
    }
    if (tok.name === 'pi' || tok.name === 'e') {
      return { kind: 'const', name: tok.name }
    }
    const kenal = c.opsi.pecahPerkalian
    if (kenal && tok.name.length > 1 && [...tok.name].every((h) => kenal.includes(h))) {
      // Huruf pertama jadi atom ini; sisanya dikembalikan ke aliran token,
      // jadi perkalian implisit & pangkat bekerja biasa: ab^3 = a·(b^3).
      const [pertama, ...sisa] = [...tok.name]
      c.sisipkan(sisa.map((h): Token => ({ kind: 'ident', name: h })))
      return { kind: 'var', name: pertama as string }
    }
    return { kind: 'var', name: tok.name }
  }

  throw new ParserFailure(`Token tidak terduga: "${JSON.stringify(tok)}".`)
}

/**
 * Mengurai satu ekspresi ATAU satu persamaan ("lhs = rhs", tepat satu "=").
 * Lebih dari satu "=" atau sisa token yang tidak terpakai adalah error.
 */
export function parseInput(raw: string, opsi: OpsiParse = {}): ParsedInput | ParseError {
  const tokens = tokenize(raw)
  if (isParseError(tokens)) return tokens

  if (tokens.length === 0) return parseError('Input kosong.')

  try {
    const c = new Cursor(tokens, opsi)
    const lhs = parseExpr(c)

    const maybeEquals = c.peek()
    let result: ParsedInput
    if (maybeEquals !== undefined && maybeEquals.kind === 'op' && maybeEquals.op === '=') {
      c.next()
      const rhs = parseExpr(c)
      const equation: Equation = { lhs, rhs }
      result = { kind: 'equation', equation }
    } else {
      result = { kind: 'expr', expr: lhs }
    }

    if (!c.atEnd()) {
      const rest = c.peek()
      if (rest !== undefined && rest.kind === 'op' && rest.op === '=') {
        return parseError('Lebih dari satu tanda "=" tidak didukung.')
      }
      return parseError('Ada sisa token yang tidak terpakai setelah ekspresi selesai diurai.')
    }

    return result
  } catch (e) {
    if (e instanceof ParserFailure) return parseError(e.message)
    throw e
  }
}
