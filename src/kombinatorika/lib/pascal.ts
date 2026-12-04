import { generateHimpunan } from './simetri.js'
import { hitungKombinasi } from './kelas-susunan.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C20 -- rekurensi Pascal C(n,k) = C(n-1,k-1) + C(n-1,k).
 * Jalur kombinatorial (keputusan 2026-12-02; mat.N20 dihindari): belah
 * himpunan k benda menurut memuat / tidak memuat benda terakhir. Korpus:
 * argumen itu "tidak dilihat sebagai pembagian kasus yang LEPAS dan
 * MENUTUPI" -- jadi DRAG di sini menguji kriteria pembelahan, bukan
 * angka segitiganya, dan melaporkan irisan & yang terlewat.
 *
 * Segitiga dibangun dari hitungKombinasi (P/k!, C14), BUKAN dari
 * rekurensinya sendiri -- supaya peraga tidak membuktikan dirinya sendiri.
 */

export function barisPascal(n: number): readonly number[] {
  return Array.from({ length: n + 1 }, (_, k) => hitungKombinasi(n, k))
}

/** Kriteria pembelahan. Hanya 'terakhir' yang lepas dan menutupi. */
export type KriteriaBelah = 'terakhir' | 'terakhir-pertama' | 'keduanya'

/** Kasus A dan B sebuah kriteria, atas himpunan k benda dari n (n >= 2). */
export function kasusKriteria(kriteria: KriteriaBelah, h: Kombinasi, n: number): { readonly a: boolean; readonly b: boolean } {
  const akhir = h.includes(n - 1)
  const awal = h.includes(0)
  switch (kriteria) {
    case 'terakhir':
      return { a: akhir, b: !akhir }
    case 'terakhir-pertama':
      return { a: akhir, b: awal }
    case 'keduanya':
      return { a: akhir && awal, b: !akhir && !awal }
  }
}

export interface HasilBelah {
  readonly n: number
  readonly k: number
  readonly cacah: number
  readonly cacahA: number
  readonly cacahB: number
  /** Masuk kedua kasus -- kasusnya tidak lepas. */
  readonly irisan: readonly Kombinasi[]
  /** Tidak masuk kasus mana pun -- kasusnya tidak menutupi. */
  readonly terlewat: readonly Kombinasi[]
}

export function belahHimpunan(kriteria: KriteriaBelah, n: number, k: number): HasilBelah {
  const semua = generateHimpunan(n, k)
  let cacahA = 0
  let cacahB = 0
  const irisan: Kombinasi[] = []
  const terlewat: Kombinasi[] = []
  for (const h of semua) {
    const { a, b } = kasusKriteria(kriteria, h, n)
    if (a) cacahA++
    if (b) cacahB++
    if (a && b) irisan.push(h)
    if (!a && !b) terlewat.push(h)
  }
  return { n, k, cacah: semua.length, cacahA, cacahB, irisan, terlewat }
}

export const BATAS_N_PASCAL = 10 // korpus: batas_tuntas: 10

export interface HasilUjiPascal {
  readonly sah: boolean
  readonly diuji: number
  readonly kasusTakLepas: number
  readonly kasusTakMenutupi: number
  readonly contoh?: HasilBelah
}

/** DRAG kom.C20: belah setiap (n,k), 2<=n<=batas, 1<=k<=n-1; periksa lepas & menutupi. */
export function ujiKriteriaTuntas(kriteria: KriteriaBelah, batasN: number = BATAS_N_PASCAL): HasilUjiPascal {
  let diuji = 0
  let kasusTakLepas = 0
  let kasusTakMenutupi = 0
  let pertama: HasilBelah | undefined
  let duaCacat: HasilBelah | undefined
  for (let n = 2; n <= batasN; n++)
    for (let k = 1; k <= n - 1; k++) {
      diuji++
      const h = belahHimpunan(kriteria, n, k)
      if (h.irisan.length > 0) kasusTakLepas++
      if (h.terlewat.length > 0) kasusTakMenutupi++
      if (h.irisan.length > 0 || h.terlewat.length > 0) pertama ??= h
      if (h.irisan.length > 0 && h.terlewat.length > 0) duaCacat ??= h
    }
  // Contoh diutamakan kasus yang memperlihatkan KEDUA cacat sekaligus.
  const contoh = duaCacat ?? pertama
  const sah = kasusTakLepas === 0 && kasusTakMenutupi === 0
  return contoh ? { sah, diuji, kasusTakLepas, kasusTakMenutupi, contoh } : { sah, diuji, kasusTakLepas, kasusTakMenutupi }
}

/**
 * STRUK kom.C20: argumen kasus-lepas, tiap langkah dengan alasannya
 * (jembatan ringan geo.G15). Predikat: 'tandai' pertama; 'memuat' dan
 * 'tidak' sesudahnya (bebas urutan); 'lepas' sesudah 'tandai'; 'simpul'
 * terakhir. Pengecoh: 'pola' (geo.G13 -- "polanya jelas") dan
 * 'tanpa-lepas' (mis.kasus-tidak-lepas).
 */
export type IdPotonganPascal = 'tandai' | 'memuat' | 'tidak' | 'lepas' | 'simpul' | 'pola' | 'tanpa-lepas'
export const POTONGAN_PASCAL_SAH: readonly IdPotonganPascal[] = ['tandai', 'memuat', 'tidak', 'lepas', 'simpul']
export const POTONGAN_PASCAL_PENGECOH: readonly IdPotonganPascal[] = ['pola', 'tanpa-lepas']

export type StatusArgumenPascal = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

export function periksaArgumenPascal(urutan: readonly IdPotonganPascal[]): StatusArgumenPascal {
  if (urutan.some((id) => POTONGAN_PASCAL_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!POTONGAN_PASCAL_SAH.every((id) => urutan.includes(id))) return 'kurang'
  const p = (id: IdPotonganPascal) => urutan.indexOf(id)
  const sah = p('tandai') === 0 && p('simpul') === urutan.length - 1
  return sah ? 'benar' : 'urutan-salah'
}

/**
 * NUM kom.C20: entri C(n,k) dari baris n-1 yang diberikan. Jawaban yang
 * sama dengan entri TETANGGA -- baris dan/atau kolom bergeser satu, jejak
 * khas penghitungan mulai 1 (miskonsepsi #3) -- dikenali terpisah.
 */
export type StatusNumPascal = 'benar' | 'indeks-mulai-satu' | 'salah'

export function periksaNumPascal(jawaban: number, n: number, k: number): StatusNumPascal {
  if (jawaban === hitungKombinasi(n, k)) return 'benar'
  const geser = [
    hitungKombinasi(n, k - 1),
    hitungKombinasi(n, k + 1),
    hitungKombinasi(n - 1, k),
    hitungKombinasi(n + 1, k),
    hitungKombinasi(n - 1, k - 1),
    hitungKombinasi(n + 1, k + 1),
  ]
  return geser.includes(jawaban) ? 'indeks-mulai-satu' : 'salah'
}
