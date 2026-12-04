import { hitungKombinasi } from './kelas-susunan.js'
import type { StatusArgumen } from './kelas-susunan.js'
import { checkEkspresiMode } from './sym/check-expression.js'
import type { CheckResult, ExpectedExpression } from './sym/types.js'

/**
 * Domain kom.C39 -- koefisien binomial dipakai di luar kombinatorika:
 * penjabaran (x + h)ⁿ dengan suku dikelompokkan menurut pangkat h, dan
 * hasil bagi selisih ((x + h)ⁿ - xⁿ)/h. Korpus: titik_kritis h = 0 BUKAN
 * formalitas -- di sana ekspresi aslinya kehilangan makna.
 */
export interface Suku {
  readonly k: number
  readonly koef: number
  readonly nilai: number
}

export const sukuJabaran = (n: number, x: number, h: number): readonly Suku[] =>
  Array.from({ length: n + 1 }, (_, k) => ({ k, koef: hitungKombinasi(n, k), nilai: hitungKombinasi(n, k) * x ** (n - k) * h ** k }))

/** TeX satu suku C(n,k) x^(n-k) h^k, disederhanakan. */
export function texSuku(n: number, k: number): string {
  const c = hitungKombinasi(n, k)
  const px = n - k === 0 ? '' : n - k === 1 ? 'x' : `x^{${n - k}}`
  const ph = k === 0 ? '' : k === 1 ? 'h' : `h^{${k}}`
  const badan = `${px}${ph}`
  return `${c === 1 && badan ? '' : c}${badan}`
}

/** SYM -- korpus: domain x ∈ ℝ, h ≠ 0, titik_kritis [h = 0]. */
const DOMAIN = { x: { kind: 'interval' as const, min: -3, max: 3 }, h: { kind: 'interval' as const, min: -2, max: 2 } }
const harap = (answerKey: string, kritis: boolean): ExpectedExpression => ({
  mode: 'ekspresi',
  answerKey,
  domainUji: DOMAIN,
  ...(kritis ? { titikKritis: [{ h: 0 }] } : {}),
  sampleCount: 30,
})
export const KUNCI_SELISIH = '((x+h)^3 - x^3)/h'
const ALTERNATIF: readonly [StatusSymSelisih, string][] = [
  ['buang-h2', '3x^2 + 3x h'],
  ['hanya-limit', '3x^2'],
  ['lupa-bagi', '3x^2 h + 3x h^2 + h^3'],
  ['lupa-koefisien', 'x^2 + x h + h^2'],
]

export type StatusSymSelisih = 'benar' | 'belum-disederhanakan' | 'buang-h2' | 'hanya-limit' | 'lupa-bagi' | 'lupa-koefisien' | 'tidak-setara' | 'tak-terbaca' | 'peubah-asing'

export function periksaSymSelisih(input: string): { readonly status: StatusSymSelisih; readonly hasil: CheckResult } {
  const penuh = checkEkspresiMode(input, harap(KUNCI_SELISIH, true))
  if (penuh.reason === 'parse-error-input') return { status: 'tak-terbaca', hasil: penuh }
  if (penuh.reason === 'peubah-asing') return { status: 'peubah-asing', hasil: penuh }
  // Setara DAN sama-sama tak terdefinisi di h = 0: pembagian dengan h belum dikerjakan.
  if (penuh.correct) return { status: 'belum-disederhanakan', hasil: penuh }
  // Setara untuk setiap h ≠ 0, tapi terdefinisi di h = 0: penjabaran yang diminta.
  const hTakNol = checkEkspresiMode(input, harap(KUNCI_SELISIH, false))
  if (hTakNol.correct) return { status: 'benar', hasil: penuh }
  for (const [st, key] of ALTERNATIF) if (checkEkspresiMode(input, harap(key, false)).correct) return { status: st, hasil: hTakNol }
  return { status: 'tidak-setara', hasil: hTakNol }
}

/** STRUK -- mengapa ((x+h)ⁿ - xⁿ)/h mendekati n·xⁿ⁻¹, dengan alasan, bukan "dibuang karena kecil". */
export type IdPotonganSelisih = 'jabar' | 'kurang' | 'bagi' | 'sisa' | 'buang' | 'nol'
export const POTONGAN_SELISIH_SAH: readonly IdPotonganSelisih[] = ['jabar', 'kurang', 'bagi', 'sisa']
export const POTONGAN_SELISIH_PENGECOH: readonly IdPotonganSelisih[] = ['buang', 'nol']
export function periksaArgumenSelisih(u: readonly IdPotonganSelisih[]): StatusArgumen {
  if (u.some((id) => POTONGAN_SELISIH_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!POTONGAN_SELISIH_SAH.every((id) => u.includes(id))) return 'kurang'
  const i = (id: IdPotonganSelisih) => u.indexOf(id)
  return i('jabar') < i('kurang') && i('kurang') < i('bagi') && i('bagi') < i('sisa') ? 'benar' : 'urutan-salah'
}
