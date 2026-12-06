import { kelompokkanIdentitas } from './identitas.js'
import type { Kategori, Kombinasi } from './types.js'

/**
 * Tata letak panggung peraga kom.C09: di mana setiap kombinasi berdiri.
 *
 * Kelompok ke-g (urutan first-seen kelompokkanIdentitas) menempati petak g
 * pada kisi `kolom` lajur; anggota ke-j kelompok itu ditumpuk di petak yang
 * sama dengan lapis j. Jadi saat kategori dicabut namanya, kombinasi yang
 * kini setara tidak lenyap: mereka berpindah ke petak yang sama dan menumpuk.
 * Panggung menganimasikan perpindahan itu, sehingga mata melihat dua benda
 * menjadi satu, bukan baris yang tiba-tiba hilang.
 */
export interface PosisiKartu {
  readonly kolom: number
  readonly baris: number
  readonly lapis: number
  /** Banyak anggota di petak ini (tumpukan "×n"). */
  readonly tumpukan: number
}

export const kunciKombinasi = (k: Kombinasi) => k.join(',')

export function tataPanggung(
  semua: readonly Kombinasi[],
  kategori: readonly Kategori[],
  bernama: readonly boolean[],
  kolom: number,
): ReadonlyMap<string, PosisiKartu> {
  const peta = new Map<string, PosisiKartu>()
  kelompokkanIdentitas(semua, kategori, bernama).forEach((g, i) => {
    g.anggota.forEach((k, j) => {
      peta.set(kunciKombinasi(k), { kolom: i % kolom, baris: Math.floor(i / kolom), lapis: j, tumpukan: g.anggota.length })
    })
  })
  return peta
}

/** Banyak baris kisi yang terisi -- tinggi panggung mengikuti ini. */
export const barisTerpakai = (peta: ReadonlyMap<string, PosisiKartu>) =>
  Math.max(0, ...[...peta.values()].map((p) => p.baris + 1))
