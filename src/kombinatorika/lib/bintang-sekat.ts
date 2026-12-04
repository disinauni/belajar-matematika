import { hitungKombinasi } from './kelas-susunan.js'
import { checkEkspresiMode } from './sym/check-expression.js'
import type { CheckResult, ExpectedExpression } from './sym/types.js'

/**
 * Domain kom.C25 -- kombinasi dengan pengulangan lewat bintang & sekat.
 * Bahan: k permen IDENTIK dibagi ke n anak yang DAPAT DIBEDAKAN (urutan
 * permen tak penting) -- dua syarat C09/C10 yang korpus tuntut dipenuhi
 * sebelum rumusnya berlaku.
 *
 * Inti node (korpus): bintang & sekat bukan trik hafalan melainkan
 * PEMASANGAN SATU-SATU (C18) antara pembagian dan deret k bintang + n-1
 * sekat. Semua fungsi di sini bekerja pada pembagian/deret konkret supaya
 * pemasangan itu bisa diperiksa tuntas, bukan hanya rumusnya.
 */

export type Simbol = '*' | '|'
export type Deret = readonly Simbol[]
export type Pembagian = readonly number[]

/** Seluruh pembagian k benda identik ke n kotak berlabel (komposisi lemah). */
export function semuaPembagian(n: number, k: number): readonly Pembagian[] {
  if (n <= 0) return k === 0 ? [[]] : []
  if (n === 1) return [[k]]
  const hasil: Pembagian[] = []
  for (let a = k; a >= 0; a--) for (const sisa of semuaPembagian(n - 1, k - a)) hasil.push([a, ...sisa])
  return hasil
}

export function keDeret(p: Pembagian): Deret {
  const d: Simbol[] = []
  p.forEach((v, i) => {
    if (i > 0) d.push('|')
    for (let j = 0; j < v; j++) d.push('*')
  })
  return d
}

export function dariDeret(d: Deret): Pembagian {
  const p = [0]
  for (const s of d) {
    if (s === '|') p.push(0)
    else p[p.length - 1] = (p[p.length - 1] ?? 0) + 1
  }
  return p
}

/** Geser sekat ke-j (0-based) satu langkah; hanya bertukar dengan bintang. */
export function geserSekat(d: Deret, j: number, arah: -1 | 1): Deret {
  const posisi = d.flatMap((s, i) => (s === '|' ? [i] : []))
  const i = posisi[j]
  if (i === undefined) return d
  const t = i + arah
  if (t < 0 || t >= d.length || d[t] !== '*') return d
  const baru = [...d]
  baru[i] = '*'
  baru[t] = '|'
  return baru
}

export const semuaMinimalSatu = (d: Deret) => dariDeret(d).every((v) => v >= 1)

/** Semua deret dengan `bintang` bintang dan `sekat` sekat (enumerasi bitmask). */
export function semuaDeret(bintang: number, sekat: number): readonly Deret[] {
  if (sekat < 0) return []
  const L = bintang + sekat
  const hasil: Deret[] = []
  for (let m = 0; m < 1 << L; m++) {
    let c = 0
    for (let i = 0; i < L; i++) if (m & (1 << i)) c++
    if (c === sekat) hasil.push(Array.from({ length: L }, (_, i) => (m & (1 << i) ? '|' : '*')))
  }
  return hasil
}

/**
 * DRAG (cakupan: tuntas) -- siswa memilih BANYAK SEKAT; mesin menjalankan
 * pemasangan untuk setiap n <= batas, k <= batas. Korpus miskonsepsi #4:
 * "siswa mengira jumlah sekat adalah k, bukan k-1" (di bahan ini: n
 * anak, jadi n-1). Lolos = untuk setiap kasus, cacah pembagian = cacah
 * deret DAN setiap deret terbaca balik jadi pembagian ke n anak yang
 * dipetakan kembali ke deret yang sama. Sekaligus memverifikasi rumus.
 */
export type AturanSekat = 'n-1' | 'n' | 'k' | 'k-1'
export const BATAS_TUNTAS_BINTANG = 6

export const banyakSekat = (a: AturanSekat, n: number, k: number) =>
  a === 'n-1' ? n - 1 : a === 'n' ? n : a === 'k' ? k : k - 1

export interface ContohGagal {
  readonly n: number
  readonly k: number
  readonly pembagian: number
  readonly deret: number
  readonly sekat: number
}

export interface HasilUjiSekat {
  readonly lolos: boolean
  readonly kasus: number
  readonly rumusCocok: boolean
  readonly contoh?: ContohGagal
}

export function ujiSekatTuntas(a: AturanSekat, batas: number = BATAS_TUNTAS_BINTANG): HasilUjiSekat {
  let kasus = 0
  let rumusCocok = true
  let contoh: ContohGagal | undefined
  let contohMenarik: ContohGagal | undefined
  for (let n = 1; n <= batas; n++)
    for (let k = 0; k <= batas; k++) {
      kasus++
      const P = semuaPembagian(n, k)
      if (P.length !== hitungKombinasi(n + k - 1, k)) rumusCocok = false
      const s = banyakSekat(a, n, k)
      const D = semuaDeret(k, s)
      const kunci = new Set(D.map((d) => d.join('')))
      const pasang =
        P.length === D.length &&
        P.every((p) => kunci.has(keDeret(p).join(''))) &&
        D.every((d) => {
          const p = dariDeret(d)
          return p.length === n && keDeret(p).join('') === d.join('')
        })
      if (!pasang) {
        const c = { n, k, pembagian: P.length, deret: D.length, sekat: s }
        contoh ??= c
        if (n >= 2 && k >= 2) contohMenarik ??= c
      }
    }
  const pilih = contohMenarik ?? contoh
  return pilih ? { lolos: false, kasus, rumusCocok, contoh: pilih } : { lolos: true, kasus, rumusCocok }
}

/** STRUK: argumen pemasangan. 'balik' dan 'hitung' boleh bertukar. */
export type IdPotonganBintang = 'tulis' | 'hitung' | 'balik' | 'posisi' | 'simpul' | 'sekat-n' | 'kata-kunci' | 'urut'
export const POTONGAN_BINTANG_PENGECOH: readonly IdPotonganBintang[] = ['sekat-n', 'kata-kunci', 'urut']
const URUTAN_SAH: readonly (readonly IdPotonganBintang[])[] = [
  ['tulis', 'hitung', 'balik', 'posisi', 'simpul'],
  ['tulis', 'balik', 'hitung', 'posisi', 'simpul'],
]

export type StatusArgumenBintang = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

export function periksaArgumenBintang(urutan: readonly IdPotonganBintang[]): StatusArgumenBintang {
  if (urutan.some((id) => POTONGAN_BINTANG_PENGECOH.includes(id))) return 'ada-pengecoh'
  const sah = URUTAN_SAH[0] as readonly IdPotonganBintang[]
  if (!sah.every((id) => urutan.includes(id))) return 'kurang'
  return URUTAN_SAH.some((u) => u.length === urutan.length && u.every((id, i) => urutan[i] === id)) ? 'benar' : 'urutan-salah'
}

/**
 * SYM ringan -- bentuk umum C(n+k-1, k) ditulis dengan faktorial.
 * domain_uji n 1..7, k 0..7. Bentuk lain yang setara (C(n+k-1, n-1))
 * otomatis diterima. Miskonsepsi yang dikenali lewat kunci alternatif:
 * n/k tertukar, lupa minus satu, kombinasi biasa, dan n^k (urutan dianggap
 * penting -- C10 gagal).
 */
const N1 = [1, 2, 3, 4, 5, 6, 7]
const K0 = [0, ...N1]
const harap = (answerKey: string, k: readonly number[] = K0, kendala: ExpectedExpression['kendala'] = []): ExpectedExpression => ({
  mode: 'ekspresi',
  answerKey,
  domainUji: { n: { kind: 'discrete', values: N1 }, k: { kind: 'discrete', values: k } },
  kendala,
  titikKritis: k[0] === 0 ? [{ k: 0 }, { n: 1 }] : [{ n: 1 }],
})

export const SYM_BINTANG = harap('(n+k-1)!/(k!(n-1)!)')
const ALT: readonly (readonly [StatusSymBintang, ExpectedExpression])[] = [
  ['tertukar', harap('(n+k-1)!/(n!(k-1)!)', N1)],
  ['lupa-minus-satu', harap('(n+k)!/(k!n!)')],
  ['tanpa-ulang', harap('n!/(k!(n-k)!)', K0, [{ kind: 'kurang-sama', kiri: 'k', kanan: 'n' }])],
  ['urutan-penting', harap('n^k')],
]

export type StatusSymBintang = 'benar' | 'tertukar' | 'lupa-minus-satu' | 'tanpa-ulang' | 'urutan-penting' | 'tidak-setara' | 'tak-terbaca' | 'peubah-asing'

export function periksaSymBintang(input: string): { readonly status: StatusSymBintang; readonly hasil: CheckResult } {
  const hasil = checkEkspresiMode(input, SYM_BINTANG)
  if (hasil.correct) return { status: 'benar', hasil }
  if (hasil.reason === 'parse-error-input') return { status: 'tak-terbaca', hasil }
  if (hasil.reason === 'peubah-asing') return { status: 'peubah-asing', hasil }
  for (const [status, e] of ALT) if (checkEkspresiMode(input, e).correct) return { status, hasil }
  return { status: 'tidak-setara', hasil }
}
