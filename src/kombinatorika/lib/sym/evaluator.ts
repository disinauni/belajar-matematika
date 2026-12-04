/*
 * Disalin dari input-ekspresi/src/lib/evaluator.ts (commit e9b1f5c) -- tiap
 * prototipe di repo ini berdiri sendiri tanpa paket bersama (presedan
 * rng.ts; keputusan Segmen C 2026-12-02). Perluasan: evaluasi faktorial (cacah saja, selain itu undefined).
 */
import type { Expr, FnName } from './ast.js'

export type Scope = Readonly<Record<string, number>>

export type EvalResult =
  | { readonly kind: 'value'; readonly value: number }
  | { readonly kind: 'undefined'; readonly reason: string }

const TAN_UNDEF_EPS = 1e-9

/**
 * Mengevaluasi sebuah Expr pada satu titik (scope: peubah -> nilai). TIDAK PERNAH
 * melempar exception -- setiap operasi domain-terbatas (pembagian nol, asin/acos
 * di luar [-1,1], ln/log <=0, tan dekat pi/2, pangkat tak terdefinisi) mengembalikan
 * `{kind:'undefined', reason}`, dipropagasi ke atas. Ini yang membuat semantik
 * `titik_kritis` bisa ditegakkan di lapisan pembanding (check-expression.ts):
 * dua sisi harus SAMA-SAMA undefined di suatu titik, bukan salah satu.
 */
export function evaluate(expr: Expr, scope: Scope): EvalResult {
  switch (expr.kind) {
    case 'num':
      return { kind: 'value', value: expr.value }

    case 'const':
      return { kind: 'value', value: expr.name === 'pi' ? Math.PI : Math.E }

    case 'var': {
      const v = scope[expr.name]
      return v === undefined
        ? { kind: 'undefined', reason: `peubah "${expr.name}" tidak ada di scope` }
        : { kind: 'value', value: v }
    }

    case 'unary': {
      const a = evaluate(expr.arg, scope)
      return a.kind === 'undefined' ? a : { kind: 'value', value: -a.value }
    }

    case 'binary': {
      const l = evaluate(expr.left, scope)
      if (l.kind === 'undefined') return l
      const r = evaluate(expr.right, scope)
      if (r.kind === 'undefined') return r

      switch (expr.op) {
        case '+':
          return { kind: 'value', value: l.value + r.value }
        case '-':
          return { kind: 'value', value: l.value - r.value }
        case '*':
          return { kind: 'value', value: l.value * r.value }
        case '/':
          return r.value === 0
            ? { kind: 'undefined', reason: 'pembagian dengan nol' }
            : { kind: 'value', value: l.value / r.value }
        case '^': {
          const res = Math.pow(l.value, r.value)
          return Number.isFinite(res)
            ? { kind: 'value', value: res }
            : { kind: 'undefined', reason: `pemangkatan tidak terdefinisi: ${l.value}^${r.value}` }
        }
      }
    }

    case 'call': {
      const a = evaluate(expr.arg, scope)
      return a.kind === 'undefined' ? a : applyFn(expr.fn, a.value)
    }

    case 'fact': {
      const a = evaluate(expr.arg, scope)
      return a.kind === 'undefined' ? a : faktorial(a.value)
    }
  }
}

const FAKTORIAL_EPS = 1e-9
/** 170! masih berhingga di double; 171! sudah Infinity. */
const FAKTORIAL_MAKS = 170

/**
 * n! hanya untuk bilangan cacah. (n-k)! dengan k > n jadi TAK TERDEFINISI,
 * bukan galat -- kembaran diskret SYM.titik_kritis (korpus kom.C21:
 * "manipulasi faktorial dilakukan tanpa memeriksa penyebutnya bermakna").
 */
function faktorial(x: number): EvalResult {
  const n = Math.round(x)
  if (Math.abs(x - n) > FAKTORIAL_EPS) return { kind: 'undefined', reason: `faktorial bilangan bukan bulat: ${x}` }
  if (n < 0) return { kind: 'undefined', reason: `faktorial bilangan negatif: ${n}` }
  if (n > FAKTORIAL_MAKS) return { kind: 'undefined', reason: `faktorial terlalu besar: ${n}` }
  let hasil = 1
  for (let i = 2; i <= n; i++) hasil *= i
  return { kind: 'value', value: hasil }
}

function applyFn(fn: FnName, x: number): EvalResult {
  switch (fn) {
    case 'sin':
      return { kind: 'value', value: Math.sin(x) }
    case 'cos':
      return { kind: 'value', value: Math.cos(x) }
    case 'tan':
      return Math.abs(Math.cos(x)) < TAN_UNDEF_EPS
        ? { kind: 'undefined', reason: 'tan tidak terdefinisi (cos x ~ 0)' }
        : { kind: 'value', value: Math.tan(x) }
    case 'asin':
      return x < -1 || x > 1
        ? { kind: 'undefined', reason: `asin di luar domain [-1,1]: ${x}` }
        : { kind: 'value', value: Math.asin(x) }
    case 'acos':
      return x < -1 || x > 1
        ? { kind: 'undefined', reason: `acos di luar domain [-1,1]: ${x}` }
        : { kind: 'value', value: Math.acos(x) }
    case 'atan':
      return { kind: 'value', value: Math.atan(x) }
    case 'sqrt':
      return x < 0
        ? { kind: 'undefined', reason: `akar dari bilangan negatif: ${x}` }
        : { kind: 'value', value: Math.sqrt(x) }
    case 'abs':
      return { kind: 'value', value: Math.abs(x) }
    case 'ln':
      return x <= 0
        ? { kind: 'undefined', reason: `ln tidak terdefinisi untuk x <= 0: ${x}` }
        : { kind: 'value', value: Math.log(x) }
    case 'log10':
      return x <= 0
        ? { kind: 'undefined', reason: `log tidak terdefinisi untuk x <= 0: ${x}` }
        : { kind: 'value', value: Math.log10(x) }
    case 'exp':
      return { kind: 'value', value: Math.exp(x) }
  }
}
