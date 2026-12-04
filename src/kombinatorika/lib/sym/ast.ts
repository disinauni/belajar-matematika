/*
 * Disalin dari input-ekspresi/src/lib/ast.ts (commit e9b1f5c) -- tiap
 * prototipe di repo ini berdiri sendiri tanpa paket bersama (presedan
 * rng.ts; keputusan Segmen C 2026-12-02). Perluasan: simpul "fact" (faktorial postfix).
 */
/**
 * AST untuk ekspresi/persamaan matematika satu-peubah (+ satu parameter bulat
 * untuk mode himpunan-berparameter). Grammar sengaja kecil -- lihat README
 * untuk daftar lengkap yang didukung dan yang sengaja tidak.
 */

export type FnName =
  | 'sin' | 'cos' | 'tan'
  | 'asin' | 'acos' | 'atan' // alias tokenizer: arcsin->asin, arccos->acos, arctan->atan
  | 'sqrt' | 'abs' | 'ln' | 'log10' | 'exp'

export type Expr =
  | { readonly kind: 'num'; readonly value: number }
  | { readonly kind: 'var'; readonly name: string }
  | { readonly kind: 'const'; readonly name: 'pi' | 'e' }
  | { readonly kind: 'unary'; readonly op: '-'; readonly arg: Expr }
  | {
      readonly kind: 'binary'
      readonly op: '+' | '-' | '*' | '/' | '^'
      readonly left: Expr
      readonly right: Expr
    }
  | { readonly kind: 'call'; readonly fn: FnName; readonly arg: Expr }
  /** Faktorial postfix n! -- terdefinisi hanya untuk bilangan cacah. */
  | { readonly kind: 'fact'; readonly arg: Expr }

export interface Equation {
  readonly lhs: Expr
  readonly rhs: Expr
}

export type ParsedInput =
  | { readonly kind: 'expr'; readonly expr: Expr }
  | { readonly kind: 'equation'; readonly equation: Equation }

const FN_NAMES: readonly FnName[] = [
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sqrt', 'abs', 'ln', 'log10', 'exp',
]

export function isFnName(s: string): s is FnName {
  return (FN_NAMES as readonly string[]).includes(s)
}

/** Mengumpulkan seluruh nama peubah bebas (bukan pi/e, bukan nama fungsi) di sebuah Expr. */
export function collectVarNames(expr: Expr, out: Set<string> = new Set()): Set<string> {
  switch (expr.kind) {
    case 'num':
    case 'const':
      break
    case 'var':
      out.add(expr.name)
      break
    case 'unary':
      collectVarNames(expr.arg, out)
      break
    case 'binary':
      collectVarNames(expr.left, out)
      collectVarNames(expr.right, out)
      break
    case 'call':
    case 'fact':
      collectVarNames(expr.arg, out)
      break
  }
  return out
}
