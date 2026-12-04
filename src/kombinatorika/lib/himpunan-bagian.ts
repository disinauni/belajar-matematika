import type { StatusArgumen } from './kelas-susunan.js'

/**
 * Domain kom.C38 -- banyaknya himpunan bagian = 2ⁿ, dilihat sebagai n
 * keputusan biner (C03, kasus paling murni) DAN sebagai jumlah satu baris
 * Pascal (C20) -- dua fakta dalam satu gambar (korpus).
 */
export const HURUF = 'abcdefghijkl'

/** Himpunan bagian sebagai bitmask, anggota ke-i masuk bila bit i menyala. */
export const anggota = (mask: number, n: number) => [...HURUF.slice(0, n)].filter((_, i) => mask & (1 << i))
export const labelHimpunan = (mask: number, n: number) => (mask === 0 ? '∅' : `{${anggota(mask, n).join(', ')}}`)
export const ukuran = (mask: number) => {
  let c = 0
  for (let m = mask; m; m &= m - 1) c++
  return c
}

/** Semua himpunan bagian, dikelompokkan menurut ukurannya (indeks = ukuran). */
export function kelompokMenurutUkuran(n: number): readonly (readonly number[])[] {
  const g: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let m = 0; m < 1 << n; m++) (g[ukuran(m)] as number[]).push(m)
  return g
}

/** Baris Pascal dari ATURAN PENJUMLAHAN (C20), bukan dari rumus. */
export function barisPascalDijumlah(n: number): readonly number[] {
  let b = [1]
  for (let i = 0; i < n; i++) b = [1, ...b.slice(1).map((x, j) => x + (b[j] as number)), 1]
  return b
}

/**
 * DRAG (cakupan: tuntas, batas_tuntas: 12) -- satu mesin, beberapa klaim
 * berbentuk "besaran(n) = f(n)" diuji untuk n = 0..12. Besaran dihitung
 * dengan MENDAFTAR (himpunan bagian) atau MENJUMLAH (baris Pascal), bukan
 * dari 2ⁿ. Pengecoh: 2n (2ⁿ dikira n dikali 2) dan 2ⁿ - 2 (∅ dan
 * himpunan itu sendiri "bukan bagian sungguhan").
 */
export type IdKlaim = 'hb-2n' | 'hb-dua-kali-n' | 'hb-tanpa-tepi' | 'pascal-2n'
export const BATAS_TUNTAS = 12

const besaran = (k: IdKlaim, n: number) => (k === 'pascal-2n' ? barisPascalDijumlah(n).reduce((a, b) => a + b, 0) : kelompokMenurutUkuran(n).reduce((a, g) => a + g.length, 0))
const klaimNilai = (k: IdKlaim, n: number) => (k === 'hb-dua-kali-n' ? 2 * n : k === 'hb-tanpa-tepi' ? 2 ** n - 2 : 2 ** n)

export interface HasilKlaim {
  readonly lolos: boolean
  readonly diuji: number
  readonly gagal?: { readonly n: number; readonly sebenarnya: number; readonly klaim: number }
}

export function ujiKlaim(k: IdKlaim, batas: number = BATAS_TUNTAS): HasilKlaim {
  for (let n = 0; n <= batas; n++) {
    const s = besaran(k, n)
    const c = klaimNilai(k, n)
    if (s !== c) return { lolos: false, diuji: n + 1, gagal: { n, sebenarnya: s, klaim: c } }
  }
  return { lolos: true, diuji: batas + 1 }
}

/** STRUK -- menurunkan 2ⁿ dari n keputusan biner. */
export type IdPotonganHB = 'keputusan' | 'dua' | 'kali' | 'satu-satu' | 'tambah' | 'pola'
export const POTONGAN_HB_SAH: readonly IdPotonganHB[] = ['keputusan', 'dua', 'kali', 'satu-satu']
export const POTONGAN_HB_PENGECOH: readonly IdPotonganHB[] = ['tambah', 'pola']
export function periksaArgumenHB(u: readonly IdPotonganHB[]): StatusArgumen {
  if (u.some((id) => POTONGAN_HB_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!POTONGAN_HB_SAH.every((id) => u.includes(id))) return 'kurang'
  const i = (id: IdPotonganHB) => u.indexOf(id)
  return i('keputusan') < i('dua') && i('dua') < i('kali') && i('keputusan') < i('satu-satu') ? 'benar' : 'urutan-salah'
}
