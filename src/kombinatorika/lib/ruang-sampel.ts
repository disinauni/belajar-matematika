import { mulberry32 } from './rng.js'

/**
 * Domain kom.C33 -- "berpeluang sama" adalah klaim pencacahan. Percobaan:
 * dua dadu adil dilempar. Tiga calon ruang sampel:
 *  - pasangan36: pasangan berurut (dadu merah, dadu putih) -- berpeluang
 *    sama karena kedua dadu adil dan saling bebas;
 *  - jumlah11: jumlah 2..12 -- hasil yang sah, TAPI tidak berpeluang sama;
 *  - takberurut21: pasangan tak berurut {a, b} -- C09 yang gagal: dadu
 *    identik dianggap tak terbedakan karena TAMPAK sama.
 *
 * Simulasi (PRED-DIST sebagai peraga, korpus): hanya AGREGAT banyak
 * lemparan yang dikembalikan, tidak pernah satu lemparan (V10).
 */
export type Ruang = 'pasangan36' | 'jumlah11' | 'takberurut21'
export const JUMLAH = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

export interface HasilSimulasi {
  readonly lemparan: number
  /** [merah-1][putih-1] */
  readonly pasangan: readonly (readonly number[])[]
  /** indeks 0 = jumlah 2 */
  readonly jumlah: readonly number[]
}

export function simulasiDuaDadu(lemparan: number, seed: number): HasilSimulasi {
  const r = mulberry32(seed)
  const pasangan = Array.from({ length: 6 }, () => new Array<number>(6).fill(0))
  const jumlah = new Array<number>(11).fill(0)
  for (let i = 0; i < lemparan; i++) {
    const a = Math.floor(r() * 6)
    const b = Math.floor(r() * 6)
    ;(pasangan[a] as number[])[b] = ((pasangan[a] as number[])[b] as number) + 1
    jumlah[a + b] = (jumlah[a + b] as number) + 1
  }
  return { lemparan, pasangan, jumlah }
}

/** Peluang tiap jumlah 2..12 MENURUT anggapan bahwa ruang r berpeluang sama. */
export function sebaranJumlahMenurut(r: Ruang): readonly number[] {
  if (r === 'jumlah11') return JUMLAH.map(() => 1 / 11)
  return JUMLAH.map((s) => {
    let c = 0
    for (let a = 1; a <= 6; a++)
      for (let b = r === 'takberurut21' ? a : 1; b <= 6; b++) if (a + b === s) c++
    return c / (r === 'takberurut21' ? 21 : 36)
  })
}

/** Jarak variasi total antara frekuensi relatif teramati dan sebaran model. */
export function jarakModel(h: HasilSimulasi, r: Ruang): number {
  const m = sebaranJumlahMenurut(r)
  return 0.5 * h.jumlah.reduce((s, c, i) => s + Math.abs(c / h.lemparan - (m[i] as number)), 0)
}

/** STRUK: ruang sampel yang dipilih BESERTA alasan keberpeluang-samaannya. */
export type Alasan = 'adil-bebas' | 'satu-hasil' | 'tampak-sama'
export type StatusRuang = 'benar' | 'ruang-tak-sama' | 'ruang-tampak' | 'alasan-salah'
export function periksaRuangSampel(r: Ruang, a: Alasan): StatusRuang {
  if (r === 'jumlah11') return 'ruang-tak-sama'
  if (r === 'takberurut21') return 'ruang-tampak'
  return a === 'adil-bebas' ? 'benar' : 'alasan-salah'
}
