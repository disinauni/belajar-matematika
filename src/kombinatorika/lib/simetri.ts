import { mulberry32 } from './rng.js'
import { generateSemuaSusunan } from './susunan.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C15 -- "notasi C(n,k) & simetri C(n,k) = C(n,n-k)". Korpus:
 * simetri harus dilihat sebagai FAKTA PENCACAHAN ("memilih k yang masuk
 * sama saja dengan memilih n-k yang tinggal"), bukan identitas aljabar
 * yang dicek lewat rumus faktorial. Karena itu modul ini mencacah himpunan
 * lewat enumerasi nyata dan memasangkan tiap himpunan dengan komplemennya
 * -- pemasangan satu-satu yang jadi pratayang C18.
 */

/** Batas tuntas DRAG korpus untuk C15: "batas_tuntas: 8". */
export const BATAS_N_SIMETRI = 8

/** Seluruh himpunan k-anggota dari {0..n-1}, terurut leksikografis. k=0 -> [[]] (satu cara: tak memilih apa-apa). */
export function generateHimpunan(n: number, k: number): readonly Kombinasi[] {
  if (n < 0 || k < 0 || k > n) return []
  const hasil: number[][] = []
  const jejak: number[] = []
  function rekursi(mulai: number): void {
    if (jejak.length === k) {
      hasil.push([...jejak])
      return
    }
    for (let i = mulai; i < n; i++) {
      jejak.push(i)
      rekursi(i + 1)
      jejak.pop()
    }
  }
  rekursi(0)
  return hasil
}

/** Komplemen terurut dari h di {0..n-1}. */
export function komplemen(h: Kombinasi, n: number): Kombinasi {
  const ada = new Set(h)
  const hasil: number[] = []
  for (let i = 0; i < n; i++) if (!ada.has(i)) hasil.push(i)
  return hasil
}

/** "{Ana, Budi}"; himpunan kosong -> "∅". */
export function labelHimpunan(h: Kombinasi, nama: readonly string[]): string {
  if (h.length === 0) return '∅'
  return '{' + h.map((i) => nama[i] ?? '?').join(', ') + '}'
}

/**
 * Untuk tiap himpunan di daftar kiri (k anggota), indeks komplemennya di
 * daftar kanan (generateHimpunan(n, n-k)). Daftar kanan terurut sendiri,
 * jadi pasangannya umumnya BUKAN baris yang sejajar -- pemasangan harus
 * dicari, tidak terbaca dari posisi.
 */
export function indeksPasangan(n: number, k: number): readonly number[] {
  const kanan = generateHimpunan(n, n - k)
  const posisi = new Map(kanan.map((h, i) => [h.join(','), i]))
  return generateHimpunan(n, k).map((h) => posisi.get(komplemen(h, n).join(',')) ?? -1)
}

/**
 * DRAG (cakupan: tuntas, batas_tuntas 8) kom.C15. Dua klaim, diuji pada
 * SEMUA pasangan 0<=k<=n<=batasN lewat enumerasi (bukan rumus):
 *  'C': banyak himpunan k-anggota = banyak himpunan (n-k)-anggota -- benar.
 *  'P': banyak susunan k dari n = banyak susunan n-k dari n -- salah;
 *       contoh penyangkal pertama dilaporkan (miskonsepsi #4: simetri
 *       dikira berlaku juga untuk P).
 */
export type JenisKlaimSimetri = 'C' | 'P'

export interface HasilUjiSimetri {
  readonly semuaBenar: boolean
  readonly diuji: number
  readonly jumlahGagal: number
  readonly contohGagal?: { readonly n: number; readonly k: number; readonly kiri: number; readonly kanan: number }
}

function cacah(jenis: JenisKlaimSimetri, n: number, k: number): number {
  if (jenis === 'C') return generateHimpunan(n, k).length
  return k === 0 ? 1 : generateSemuaSusunan(n, k).length
}

export function ujiSimetriTuntas(jenis: JenisKlaimSimetri, batasN: number = BATAS_N_SIMETRI): HasilUjiSimetri {
  // Tidak berhenti di kegagalan pertama: banyaknya pasangan yang gagal ikut
  // dilaporkan, supaya klaim P tidak terlihat runtuh "cuma di kasus tepi".
  let diuji = 0
  let jumlahGagal = 0
  let contohGagal: HasilUjiSimetri['contohGagal']
  for (let n = 0; n <= batasN; n++)
    for (let k = 0; k <= n; k++) {
      diuji++
      const kiri = cacah(jenis, n, k)
      const kanan = cacah(jenis, n, n - k)
      if (kiri !== kanan) {
        jumlahGagal++
        // contoh yang ditampilkan: pertama dengan 1<=k<n (bukan kasus tepi k=0/k=n)
        if (!contohGagal && k >= 1 && k < n) contohGagal = { n, k, kiri, kanan }
      }
    }
  if (jumlahGagal === 0) return { semuaBenar: true, diuji, jumlahGagal }
  return contohGagal ? { semuaBenar: false, diuji, jumlahGagal, contohGagal } : { semuaBenar: false, diuji, jumlahGagal }
}

/**
 * COCOK tiga arah kom.C15: notasi C(n,k) <-> notasi C(n,n-k) <-> deskripsi
 * verbal. Tiap kolom diacak independen (seed berbeda); satu triple
 * terkunci hanya kalau ketiga kartu ber-id sama.
 */
export interface TripelSimetri {
  readonly id: string
  readonly notasiA: string
  readonly notasiB: string
  readonly verbal: string
}

export interface KartuTripel {
  readonly id: string
  readonly isi: string
}

function acak<T>(arr: readonly T[], rand: () => number): T[] {
  const hasil = [...arr]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as T
    hasil[i] = hasil[j] as T
    hasil[j] = tmp
  }
  return hasil
}

export function buatSoalTripel(tripel: readonly TripelSimetri[], seed: number) {
  return {
    a: acak(tripel, mulberry32(seed)).map((t) => ({ id: t.id, isi: t.notasiA })),
    b: acak(tripel, mulberry32(seed + 1)).map((t) => ({ id: t.id, isi: t.notasiB })),
    v: acak(tripel, mulberry32(seed + 2)).map((t) => ({ id: t.id, isi: t.verbal })),
  } as const
}

export function cocokTripel(idA: string, idB: string, idV: string): boolean {
  return idA === idB && idB === idV
}
