import { hitungKombinasi } from './kelas-susunan.js'
import { mulberry32 } from './rng.js'
import { checkEkspresiMode } from './sym/check-expression.js'
import type { CheckResult, ExpectedExpression } from './sym/types.js'

/**
 * Domain kom.C36 -- koefisien binomial di dalam sebaran binomial.
 * Percobaan: n tembakan bebas, tiap tembakan masuk (M) dengan peluang p.
 * Inti node (korpus): C(n,k) MENCACAH urutan mana saja yang memberi k
 * masuk; tiap urutan itu berpeluang p^k (1-p)^(n-k).
 *
 * PRED-DIST (rezim ST): simulasi ber-seed hanya mengembalikan AGREGAT
 * banyak replikasi -- tidak pernah satu replikasi (V10, larangan PRED).
 */
export const peluangBinomial = (n: number, k: number, p: number) => hitungKombinasi(n, k) * p ** k * (1 - p) ** (n - k)
export const sebaranBinomial = (n: number, p: number) => Array.from({ length: n + 1 }, (_, k) => peluangBinomial(n, k, p))

export function urutanDenganK(n: number, k: number): readonly string[] {
  const r: string[] = []
  for (let b = 0; b < 1 << n; b++) {
    const s = Array.from({ length: n }, (_, i) => (b & (1 << (n - 1 - i)) ? 'M' : 'G')).join('')
    if ([...s].filter((c) => c === 'M').length === k) r.push(s)
  }
  return r.sort().reverse()
}

/**
 * Urutan untuk ditampilkan. Data memakai M (masuk) / G (gagal); dalam
 * bahasa Inggris "M" terbaca *miss*, jadi versi Inggris menulis H (hit)
 * dan M (miss). Urutan daftar tidak berubah.
 */
export const tampilUrutan = (u: string, lang: 'id' | 'en' = 'id') =>
  lang === 'en' ? [...u].map((c) => (c === 'M' ? 'H' : 'M')).join('') : u

/** Agregat `replikasi` kali n tembakan: frekuensi tiap k. */
export function simulasiBinomial(n: number, p: number, replikasi: number, seed: number): readonly number[] {
  const r = mulberry32(seed)
  const f = new Array<number>(n + 1).fill(0)
  for (let i = 0; i < replikasi; i++) {
    let k = 0
    for (let j = 0; j < n; j++) if (r() < p) k++
    f[k] = (f[k] as number) + 1
  }
  return f
}

const normal = (xs: readonly number[]) => {
  const s = xs.reduce((a, b) => a + b, 0)
  return s === 0 ? xs.map(() => 0) : xs.map((x) => x / s)
}
export const jarakSebaran = (a: readonly number[], b: readonly number[]) => {
  const A = normal(a)
  const B = normal(b)
  return 0.5 * A.reduce((s, x, i) => s + Math.abs(x - (B[i] as number)), 0)
}

/** PRED-DIST: bandingkan BENTUK prediksi dengan agregat replikasi. */
export type StatusPrediksiDist = 'cocok' | 'kosong' | 'datar' | 'puncak-bergeser' | 'bentuk-meleset'
export const AMBANG_COCOK = 0.15
export function periksaPrediksiDist(prediksi: readonly number[], agregat: readonly number[]): { status: StatusPrediksiDist; jarak: number } {
  if (prediksi.every((x) => x === 0)) return { status: 'kosong', jarak: 1 }
  const jarak = jarakSebaran(prediksi, agregat)
  if (jarak <= AMBANG_COCOK) return { status: 'cocok', jarak }
  const maks = Math.max(...prediksi)
  const min = Math.min(...prediksi)
  if (min > 0 && maks / min < 1.6) return { status: 'datar', jarak }
  const argmax = (xs: readonly number[]) => xs.indexOf(Math.max(...xs))
  if (Math.abs(argmax(prediksi) - argmax(agregat)) >= 2) return { status: 'puncak-bergeser', jarak }
  return { status: 'bentuk-meleset', jarak }
}

/** SYM -- korpus: domain_uji 0 <= k <= n, titik_kritis [k = 0, k = n]. */
const domain = {
  n: { kind: 'discrete' as const, values: [1, 2, 3, 4, 5, 6, 7, 8] },
  k: { kind: 'discrete' as const, values: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
  p: { kind: 'interval' as const, min: 0.05, max: 0.95 },
}
const harap = (answerKey: string): ExpectedExpression => ({
  mode: 'ekspresi',
  answerKey,
  domainUji: domain,
  kendala: [{ kind: 'kurang-sama', kiri: 'k', kanan: 'n' }],
  titikKritis: [{ k: 0 }, { k: 'n' }],
  sampleCount: 40,
})
export const SYM_SEBARAN = harap('n!/(k!(n-k)!) * p^k * (1-p)^(n-k)')
const ALTERNATIF: readonly [StatusSymSebaran, ExpectedExpression][] = [
  ['tanpa-koefisien', harap('p^k * (1-p)^(n-k)')],
  ['pangkat-tertukar', harap('n!/(k!(n-k)!) * p^(n-k) * (1-p)^k')],
]

/** C(a,b) -> faktorial, untuk argumen tanpa kurung bersarang. */
export const praprosesC = (s: string) => s.replace(/C\(\s*([^(),]+?)\s*,\s*([^(),]+?)\s*\)/g, '(($1)!/(($2)!(($1)-($2))!))')

export type StatusSymSebaran = 'benar' | 'tanpa-koefisien' | 'pangkat-tertukar' | 'tepi-tak-bermakna' | 'tidak-setara' | 'tak-terbaca' | 'peubah-asing'
export function periksaSymSebaran(input: string): { readonly status: StatusSymSebaran; readonly hasil: CheckResult } {
  const s = praprosesC(input)
  const hasil = checkEkspresiMode(s, SYM_SEBARAN)
  if (hasil.correct) return { status: 'benar', hasil }
  if (hasil.reason === 'parse-error-input') return { status: 'tak-terbaca', hasil }
  if (hasil.reason === 'peubah-asing') return { status: 'peubah-asing', hasil }
  for (const [st, e] of ALTERNATIF) if (checkEkspresiMode(s, e).correct) return { status: st, hasil }
  const t = hasil.titikGagal
  if (hasil.reason === 'undefined-mismatch' && t && (t.k === 0 || t.k === t.n)) return { status: 'tepi-tak-bermakna', hasil }
  return { status: 'tidak-setara', hasil }
}
