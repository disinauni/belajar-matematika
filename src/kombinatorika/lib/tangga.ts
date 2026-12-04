import { collectVarNames } from './sym/ast.js'
import { isParseError } from './sym/errors.js'
import { evaluate } from './sym/evaluator.js'
import { parseInput } from './sym/parser.js'

/**
 * Domain kom.C29 -- rekursi sebagai alat cacah: banyaknya cara menaiki n
 * anak tangga dengan langkah 1 atau 2. T(1) = 1, T(2) = 2,
 * T(n) = T(n-1) + T(n-2) -- DITURUNKAN dari pembagian kasus langkah
 * terakhir (C04: dua kasus lepas & menutupi), bukan dibaca dari pola tabel
 * (korpus: geo.G13 untuk keempat kalinya, "di bahan yang paling
 * meyakinkan").
 */
export type Jalur = readonly (1 | 2)[]

export function semuaJalur(n: number): readonly Jalur[] {
  if (n === 0) return [[]]
  if (n < 0) return []
  return [...semuaJalur(n - 1).map((j) => [...j, 1 as const]), ...semuaJalur(n - 2).map((j) => [...j, 2 as const])]
}

export function T(n: number): number {
  let a = 1 // T(0)
  let b = 1 // T(1)
  if (n <= 1) return 1
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b]
  return b
}

/**
 * SYM -- korpus: "mode ekspresi, domain_uji n cacah >= basis, titik_kritis
 * [nilai basis]". Siswa menulis RUAS KANAN T(n) dengan a = T(n-1),
 * b = T(n-2) (boleh memuat n). Diperiksa untuk n = 3..15 dengan a, b dari
 * barisan sebenarnya; n = 3 adalah titik kritis (pemakaian pertama basis).
 * 'cocok-sebagian' = benar di awal lalu gagal: pola yang terlihat dari
 * beberapa baris tabel, bukan hubungan yang diturunkan.
 */
export const N_AWAL_SYM = 3
export const N_AKHIR_SYM = 15
export type StatusSymTangga = 'benar' | 'salah-di-basis' | 'cocok-sebagian' | 'tak-terbaca' | 'peubah-asing'

export interface HasilSymTangga {
  readonly status: StatusSymTangga
  readonly nGagal?: number
  readonly harap?: number
  readonly dapat?: number
  readonly detail?: string
}

export function periksaSymTangga(input: string): HasilSymTangga {
  const p = parseInput(input)
  if (isParseError(p)) return { status: 'tak-terbaca', detail: p.message }
  if (p.kind !== 'expr') return { status: 'tak-terbaca', detail: 'tulis ruas kanannya saja' }
  const asing = [...collectVarNames(p.expr)].filter((v) => !['a', 'b', 'n'].includes(v))
  if (asing.length > 0) return { status: 'peubah-asing', detail: asing.join(', ') }
  for (let n = N_AWAL_SYM; n <= N_AKHIR_SYM; n++) {
    const r = evaluate(p.expr, { n, a: T(n - 1), b: T(n - 2) })
    const dapat = r.kind === 'value' ? r.value : Number.NaN
    if (!(Math.abs(dapat - T(n)) < 1e-9)) return { status: n === N_AWAL_SYM ? 'salah-di-basis' : 'cocok-sebagian', nGagal: n, harap: T(n), dapat }
  }
  return { status: 'benar' }
}

/**
 * STRUK -- "menurunkan rekursinya dari pembagian kasus". Kendala urutan
 * (bukan satu urutan linear): 'terakhir' sebelum kedua kasus; kedua kasus
 * boleh bertukar; 'lepas' setelah 'terakhir' dan sebelum 'jumlah';
 * 'jumlah' setelah kedua kasus; 'basis' di mana saja. Pengecoh: 'pola'
 * (tabel dianggap bukti -- geo.G13), 'kali' (kasus dikalikan -- C05).
 */
export type IdPotonganTangga = 'terakhir' | 'kasus1' | 'kasus2' | 'lepas' | 'jumlah' | 'basis' | 'pola' | 'kali'
export const POTONGAN_TANGGA_SAH: readonly IdPotonganTangga[] = ['terakhir', 'kasus1', 'kasus2', 'lepas', 'jumlah', 'basis']
export const POTONGAN_TANGGA_PENGECOH: readonly IdPotonganTangga[] = ['pola', 'kali']
export type StatusArgumenTangga = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

export function periksaArgumenTangga(u: readonly IdPotonganTangga[]): StatusArgumenTangga {
  if (u.some((id) => POTONGAN_TANGGA_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!POTONGAN_TANGGA_SAH.every((id) => u.includes(id))) return 'kurang'
  const i = (id: IdPotonganTangga) => u.indexOf(id)
  const ok = i('terakhir') < i('kasus1') && i('terakhir') < i('kasus2') && i('terakhir') < i('lepas') && i('lepas') < i('jumlah') && i('kasus1') < i('jumlah') && i('kasus2') < i('jumlah')
  return ok ? 'benar' : 'urutan-salah'
}
