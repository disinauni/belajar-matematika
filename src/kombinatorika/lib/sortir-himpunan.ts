import { mulberry32 } from './rng.js'
import { wilayahAnggota } from './himpunan.js'
import type { RincianHimpunan, WilayahHimpunan } from './himpunan.js'

/**
 * Instrumen STRUK-reimagined kom.C04: bukan menyusun URUTAN (C03) tapi
 * mengelompokkan ke BIN. Fisher-Yates di sini SENGAJA duplikat kecil dari
 * acakLangkah() (struk-langkah.ts) dan acak() privat (cocok-daun.ts) --
 * precedent yang sudah dipakai dua kali di repo ini, bukan diekstrak ke
 * rng.ts supaya nol risiko regresi ke C02/C03 yang sudah terverifikasi.
 */
export function acakChipHimpunan(rincian: RincianHimpunan, seed: number): readonly number[] {
  const rand = mulberry32(seed)
  const hasil = [...rincian.gabungan]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as number
    hasil[i] = hasil[j] as number
    hasil[j] = tmp
  }
  return hasil
}

/**
 * Peta nilai chip -> bin yang dipilih siswa. Bukan array posisi (beda dari
 * STRUK C03) karena di sini yang diuji adalah KEANGGOTAAN bin, bukan urutan.
 */
export type PenempatanSortir = ReadonlyMap<number, WilayahHimpunan>

export interface HasilPeriksaSortir {
  readonly semuaBenar: boolean
  readonly jumlahBenar: number
  readonly jumlahTotal: number
}

/**
 * "X dari Y benar" TANPA membocorkan YANG MANA -- struktur return-nya sendiri
 * tidak punya tempat untuk info per-item, jadi UI tidak bisa membocorkannya
 * bahkan kalau lupa disiplin, sama seperti CheckResult.missingCount vs
 * .missing di C01, hanya di sini bahkan .missing-nya pun tidak ada.
 */
export function periksaSortirHimpunan(penempatan: PenempatanSortir, rincian: RincianHimpunan): HasilPeriksaSortir {
  const jumlahTotal = rincian.gabungan.length
  let jumlahBenar = 0
  for (const nilai of rincian.gabungan) {
    if (penempatan.get(nilai) === wilayahAnggota(rincian, nilai)) jumlahBenar += 1
  }
  return {
    semuaBenar: jumlahBenar === jumlahTotal && penempatan.size === jumlahTotal,
    jumlahBenar,
    jumlahTotal,
  }
}
