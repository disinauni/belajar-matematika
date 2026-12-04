import { hitungKombinasi } from './kelas-susunan.js'
import { checkEkspresiMode } from './sym/check-expression.js'
import type { CheckResult, ExpectedExpression } from './sym/types.js'

/**
 * Domain kom.C23 -- inklusi-eksklusi. Korpus: "rumus tiga himpunan dihafal
 * dengan pola tanda ±, tanpa dilihat bahwa tiap suku MEMPERBAIKI cacah
 * yang salah dari suku sebelumnya". Semua di sini dihitung per WILAYAH:
 * wilayah = bitmask himpunan yang memuatnya (A=1, B=2, C=4; 1..7), suku =
 * bitmask himpunan yang diiriskan, bertanda + bila ganjil banyaknya.
 */

export type Mask = number
export const WILAYAH: readonly Mask[] = [1, 2, 4, 3, 5, 6, 7]
export const SUKU: readonly Mask[] = [1, 2, 4, 3, 5, 6, 7]

const popcount = (m: number) => [...m.toString(2)].filter((c) => c === '1').length
export const tandaSuku = (t: Mask): 1 | -1 => (popcount(t) % 2 === 1 ? 1 : -1)

/** Berapa kali wilayah r sudah dicacah oleh suku-suku aktif (bertanda). */
export function kaliDicacahWilayah(r: Mask, sukuAktif: readonly Mask[]): number {
  return sukuAktif.reduce((a, t) => ((r & t) === t ? a + tandaSuku(t) : a), 0)
}

export type CacahWilayah = Readonly<Record<Mask, number>>

/** |irisan himpunan di t| = jumlah cacah wilayah yang memuat semua himpunan di t. */
export function nilaiSuku(t: Mask, w: CacahWilayah): number {
  return WILAYAH.filter((r) => (r & t) === t).reduce((a, r) => a + (w[r] ?? 0), 0)
}

export const gabungan = (w: CacahWilayah) => WILAYAH.reduce((a, r) => a + (w[r] ?? 0), 0)

/** Ruas kanan inklusi-eksklusi lengkap -- test memastikan selalu = gabungan. */
export const rumusInklusiEksklusi = (w: CacahWilayah) => SUKU.reduce((a, t) => a + tandaSuku(t) * nilaiSuku(t, w), 0)

/**
 * Wilayah di tepat m himpunan, setelah suku sampai orde j:
 * Σ_{i=1..j} (−1)^(i+1) C(m,i). m=3: 3, 0, 1. m=4: 4, −2, 2, 1 -- di
 * EMPAT himpunan, pola ± sampai irisan-tiga belum membereskannya.
 */
export function kaliDicacahOrde(m: number, j: number): number {
  let s = 0
  for (let i = 1; i <= Math.min(j, m); i++) s += (i % 2 === 1 ? 1 : -1) * hitungKombinasi(m, i)
  return s
}

/** STRUK: tabel kali-dicacah untuk wilayah tengah (A∩B∩C) dan A∩B saja, setelah tahap 1/2/3. */
export interface IsianTahap {
  readonly tengah: readonly (number | null)[]
  readonly duaSaja: readonly (number | null)[]
}

export const KUNCI_TAHAP = { tengah: [3, 0, 1], duaSaja: [2, 1, 1] } as const

export function periksaTahap(isian: IsianTahap): readonly string[] {
  const salah: string[] = []
  KUNCI_TAHAP.tengah.forEach((v, i) => isian.tengah[i] !== v && salah.push(`tengah-${i}`))
  KUNCI_TAHAP.duaSaja.forEach((v, i) => isian.duaSaja[i] !== v && salah.push(`dua-${i}`))
  return salah
}

/** MANIP: syarat susunan -- gabungan = target, wilayah tengah >= 1 (supaya suku irisan-tiga bermakna). */
export function periksaSusunan(w: CacahWilayah, target: number): boolean {
  return gabungan(w) === target && (w[7] ?? 0) >= 1
}

/**
 * SYM ringan: bentuk umum dengan peubah satu huruf --
 * a,b,c = |A|,|B|,|C|; p,q,r = |A∩B|,|A∩C|,|B∩C|; t = |A∩B∩C|.
 */
const R = { kind: 'interval', min: 0, max: 20 } as const
const symIE = (key: string): ExpectedExpression => ({
  mode: 'ekspresi',
  answerKey: key,
  domainUji: { a: R, b: R, c: R, p: R, q: R, r: R, t: R },
})

export type StatusSymIE = 'benar' | 'irisan-tiga-dikurangi' | 'irisan-tiga-lupa' | 'atau-eksklusif' | 'tidak-setara' | 'tak-terbaca' | 'peubah-asing'

export function periksaSymIE(input: string): { readonly status: StatusSymIE; readonly hasil: CheckResult } {
  const hasil = checkEkspresiMode(input, symIE('a+b+c-p-q-r+t'))
  if (hasil.correct) return { status: 'benar', hasil }
  if (hasil.reason === 'parse-error-input') return { status: 'tak-terbaca', hasil }
  if (hasil.reason === 'peubah-asing') return { status: 'peubah-asing', hasil }
  const sama = (k: string) => checkEkspresiMode(input, symIE(k)).correct
  if (sama('a+b+c-p-q-r-t')) return { status: 'irisan-tiga-dikurangi', hasil }
  if (sama('a+b+c-p-q-r')) return { status: 'irisan-tiga-lupa', hasil }
  if (sama('a+b+c')) return { status: 'atau-eksklusif', hasil }
  return { status: 'tidak-setara', hasil }
}
