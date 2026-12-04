import { hitungKombinasi } from './kelas-susunan.js'
import type { Expr } from './sym/ast.js'
import { isParseError } from './sym/errors.js'
import { parseInput } from './sym/parser.js'
import { checkEkspresiMode } from './sym/check-expression.js'
import type { CheckResult, ExpectedExpression } from './sym/types.js'

/**
 * Domain kom.C22 -- teorema binomial sebagai PENCACAHAN SUKU. Korpus: "koefisien
 * dikira diambil dari segitiga Pascal tanpa pernah dilihat bahwa ia cacah
 * cara memilih dari mana x diambil". Satu suku hasil jabaran penuh
 * (a+b)^n = satu kata panjang n atas {a, b}: huruf ke-i = pilihan dari
 * kurung ke-i. Koefisien a^(n-k) b^k = banyak kata dengan tepat k huruf b
 * = banyak cara memilih k kurung yang menyumbang b = C(n,k).
 */

/** Seluruh 2^n suku jabaran penuh, urutan perkalian kurung demi kurung. */
export function jabarkanPenuh(n: number): readonly string[] {
  let kata = ['']
  for (let i = 0; i < n; i++) kata = kata.flatMap((w) => [w + 'a', w + 'b'])
  return kata
}

export interface KelompokSuku {
  readonly pangkatA: number
  readonly pangkatB: number
  readonly kata: readonly string[]
}

/** Suku yang sama berkumpul: dikelompokkan menurut banyak huruf b (k = 0..n). */
export function kumpulkanSuku(n: number): readonly KelompokSuku[] {
  const semua = jabarkanPenuh(n)
  return Array.from({ length: n + 1 }, (_, k) => ({
    pangkatA: n - k,
    pangkatB: k,
    kata: semua.filter((w) => [...w].filter((c) => c === 'b').length === k),
  }))
}

/** STRUK fase 1: pilihan kurung (indeks 0..n-1) yang menyumbang b -> kata. */
export function kataDariPilihan(pilihan: readonly number[], n: number): string {
  return Array.from({ length: n }, (_, i) => (pilihan.includes(i) ? 'b' : 'a')).join('')
}

export type StatusPilihanKurung = 'baru' | 'sudah-ada' | 'ukuran-salah'

export function periksaPilihanKurung(pilihan: readonly number[], k: number, sudah: readonly string[], n: number): StatusPilihanKurung {
  if (pilihan.length !== k) return 'ukuran-salah'
  return sudah.includes(kataDariPilihan(pilihan, n)) ? 'sudah-ada' : 'baru'
}

/** Suku penjabaran "sudah dijabarkan": jumlah suku yang masing-masing tak memuat + atau -. */
export function sudahDijabarkan(input: string): boolean {
  const p = parseInput(input, { pecahPerkalian: ['a', 'b'] })
  if (isParseError(p) || p.kind !== 'expr') return false
  const adaJumlah = (e: Expr): boolean => {
    switch (e.kind) {
      case 'binary':
        return e.op === '+' || e.op === '-' || adaJumlah(e.left) || adaJumlah(e.right)
      case 'unary':
        return adaJumlah(e.arg)
      case 'call':
      case 'fact':
        return adaJumlah(e.arg)
      default:
        return false
    }
  }
  const suku = (e: Expr): readonly Expr[] =>
    e.kind === 'binary' && (e.op === '+' || e.op === '-') ? [...suku(e.left), ...suku(e.right)] : e.kind === 'unary' ? suku(e.arg) : [e]
  return suku(p.expr).every((s) => !adaJumlah(s))
}

const REAL = { kind: 'interval', min: -3, max: 3 } as const
const symBinomial = (key: string): ExpectedExpression => ({ mode: 'ekspresi', answerKey: key, domainUji: { a: REAL, b: REAL } })

export type StatusSymBinomial = 'benar' | 'belum-dijabarkan' | 'ilusi-linear' | 'tidak-setara' | 'tak-terbaca' | 'peubah-asing'

export function periksaSymBinomial(input: string, n: number): { readonly status: StatusSymBinomial; readonly hasil: CheckResult } {
  const hasil = checkEkspresiMode(input, symBinomial(`(a+b)^${n}`))
  if (hasil.reason === 'parse-error-input') return { status: 'tak-terbaca', hasil }
  if (hasil.reason === 'peubah-asing') return { status: 'peubah-asing', hasil }
  if (hasil.correct) return { status: sudahDijabarkan(input) ? 'benar' : 'belum-dijabarkan', hasil }
  if (checkEkspresiMode(input, symBinomial(`a^${n} + b^${n}`)).correct) return { status: 'ilusi-linear', hasil }
  return { status: 'tidak-setara', hasil }
}

/** NUM: koefisien a^(n-k) b^k. Jawaban = C(n,k±1) (suku dihitung mulai k = 1) dikenali terpisah. */
export type StatusNumBinomial = 'benar' | 'geser-satu' | 'salah'

export function periksaNumBinomial(jawaban: number, n: number, k: number): StatusNumBinomial {
  if (jawaban === hitungKombinasi(n, k)) return 'benar'
  return [hitungKombinasi(n, k - 1), hitungKombinasi(n, k + 1)].includes(jawaban) ? 'geser-satu' : 'salah'
}
