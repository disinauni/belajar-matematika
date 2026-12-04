import { hitungKombinasi } from './kelas-susunan.js'
import { log10Fungsi } from './ledakan.js'

/**
 * Domain kom.C37 -- cacah yang terlalu besar untuk didaftar: orde
 * besaran. Garis bilangan log10 dengan PENANDA (besaran yang ukurannya
 * dikenal, dibulatkan -- hanya ordenya yang dipakai) dan CACAH yang
 * dihitung di cabang ini. Semua dalam log10 supaya 52! tidak meluap.
 */
export interface Penanda {
  readonly id: string
  readonly teks: string
  readonly en: string
  readonly log10: number
}

export const PENANDA: readonly Penanda[] = [
  { id: 'hari', teks: 'detik dalam sehari', en: 'seconds in a day', log10: Math.log10(86400) },
  { id: 'tahun', teks: 'detik dalam setahun', en: 'seconds in a year', log10: Math.log10(365.25 * 86400) },
  { id: 'bumi', teks: 'penduduk bumi', en: 'people on Earth', log10: Math.log10(8e9) },
  { id: 'semesta-detik', teks: 'detik sejak alam semesta lahir', en: 'seconds since the universe began', log10: Math.log10(4.35e17) },
  { id: 'garam', teks: 'atom dalam sebutir garam', en: 'atoms in a grain of salt', log10: 18 },
  { id: 'air', teks: 'molekul air dalam segelas air', en: 'water molecules in a glass of water', log10: Math.log10(8.4e24) },
  { id: 'atom', teks: 'atom di alam semesta teramati', en: 'atoms in the observable universe', log10: 80 },
]

export interface Cacah {
  readonly id: string
  readonly teks: string
  readonly en: string
  readonly log10: number
}

export const CACAH: readonly Cacah[] = [
  { id: 'poker', teks: 'tangan poker 5 kartu: C(52, 5)', en: '5-card poker hands: C(52, 5)', log10: Math.log10(hitungKombinasi(52, 5)) },
  { id: 'f10', teks: 'susunan 10 buku: 10!', en: 'arrangements of 10 books: 10!', log10: log10Fungsi('nf', 10) },
  { id: 'f20', teks: 'urutan 20 kota: 20!', en: 'orders of 20 cities: 20!', log10: log10Fungsi('nf', 20) },
  { id: 'p64', teks: 'himpunan bagian 64 benda: 2⁶⁴', en: 'subsets of 64 objects: 2⁶⁴', log10: 64 * Math.log10(2) },
  { id: 'f52', teks: 'cara mengocok 52 kartu: 52!', en: 'ways to shuffle 52 cards: 52!', log10: log10Fungsi('nf', 52) },
]

/** Label dalam bahasa tampilan; id dan data tetap. */
export const teksLabel = (x: { teks: string; en: string }, lang: 'id' | 'en' = 'id') => (lang === 'en' ? x.en : x.teks)

/** Dua penanda yang mengapit sebuah nilai log10 (bisa undefined di ujung). */
export function apit(log10x: number): { bawah?: Penanda; atas?: Penanda } {
  const urut = [...PENANDA].sort((a, b) => a.log10 - b.log10)
  let bawah: Penanda | undefined
  let atas: Penanda | undefined
  for (const p of urut) {
    if (p.log10 <= log10x) bawah = p
    else if (!atas) atas = p
  }
  return { ...(bawah ? { bawah } : {}), ...(atas ? { atas } : {}) }
}

/** Banyak angka (digit) bilangan bulat positif = orde + 1 -- sumber miskonsepsi beda-satu-orde. */
export const banyakAngka = (log10x: number) => Math.floor(log10x + 1e-12) + 1
