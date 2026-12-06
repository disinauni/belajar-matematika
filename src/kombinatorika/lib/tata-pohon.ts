import { urutkanDanDedupeKombinasi } from './kombinasi.js'
import type { Kombinasi } from './types.js'

/**
 * Tata letak pohon yang tumbuh (panggung C02, #78). Seperti bangunPohon,
 * hanya cabang yang sudah dipilih yang ada: tidak ada petak kosong yang
 * membocorkan bentuk pohon lengkap. Daun berjejer menurut urutan daftar
 * terurut; simpul dalam berada di tengah daun pertama dan terakhirnya,
 * jadi pohon merapat sendiri setiap kali satu daun bertambah.
 *
 * Kunci simpul adalah awalan kombinasinya ("" untuk akar, "0" untuk kemeja
 * Merah, "0,2" untuk daun Merah + Abu-abu), supaya simpul yang sama tetap
 * elemen yang sama di antara render dan posisinya bisa bertransisi.
 */
export interface SimpulPohon {
  readonly kunci: string
  readonly induk: string | null
  readonly level: number
  readonly awalan: Kombinasi
  /** Posisi tegak dalam satuan baris daun (0 = daun pertama). */
  readonly y: number
  readonly daun: boolean
}

export function tataPohon(daftar: readonly Kombinasi[], banyakLevel: number): readonly SimpulPohon[] {
  const terurut = urutkanDanDedupeKombinasi(daftar)
  const rentang = new Map<string, { awalan: Kombinasi; level: number; dari: number; sampai: number }>()
  terurut.forEach((k, i) => {
    for (let level = 0; level <= banyakLevel; level++) {
      const awalan = k.slice(0, level)
      const kunci = awalan.join(',')
      const r = rentang.get(kunci)
      if (r) r.sampai = i
      else rentang.set(kunci, { awalan, level, dari: i, sampai: i })
    }
  })
  return [...rentang.entries()].map(([kunci, r]) => ({
    kunci,
    induk: r.level === 0 ? null : r.awalan.slice(0, -1).join(','),
    level: r.level,
    awalan: r.awalan,
    y: (r.dari + r.sampai) / 2,
    daun: r.level === banyakLevel,
  }))
}

/** Banyak garis cabang = banyak simpul selain akar. */
export const banyakGaris = (simpul: readonly SimpulPohon[]) => simpul.filter((s) => s.level > 0).length
