import { mulberry32 } from './rng.js'

/**
 * Domain kom.C24 -- prinsip sarang merpati, node KONTRAS: "seluruh cabang
 * sampai C23 menjawab 'berapa banyak'; node ini menjawab 'ada atau tidak'
 * tanpa pernah menghitung berapa". Korpus: satu-satunya node rantai ini
 * yang TIDAK dapat diasesmen dengan pencacahan tuntas (∀ penempatan ∃
 * sarang) -- mesin dapat MENYANGKAL klaim yang salah, tak dapat
 * MEMBENARKAN yang benar. Maka mesin di sini peraga, bukan asesmen.
 *
 * Penempatan bergantian: percobaan genap acak seragam, percobaan ganjil
 * acak-tapi-menyebar (tiap merpati ke salah satu sarang terkosong). Yang
 * menyebar adalah lawan terkuat bagi klaim "pasti ada sarang ganda":
 * kalau sarang cukup, ia langsung menemukan penyangkal (percobaan ke-2).
 */

export type Penempatan = readonly number[] // penempatan[i] = sarang merpati ke-i

export function tempatkan(merpati: number, sarang: number, rand: () => number, menyebar: boolean): Penempatan {
  const isi = new Array<number>(sarang).fill(0)
  const hasil: number[] = []
  for (let i = 0; i < merpati; i++) {
    let s: number
    if (menyebar) {
      const min = Math.min(...isi)
      const kandidat = isi.flatMap((v, j) => (v === min ? [j] : []))
      s = kandidat[Math.floor(rand() * kandidat.length)] as number
    } else s = Math.floor(rand() * sarang)
    isi[s] = (isi[s] ?? 0) + 1
    hasil.push(s)
  }
  return hasil
}

export function isiSarang(p: Penempatan, sarang: number): readonly number[] {
  const isi = new Array<number>(sarang).fill(0)
  for (const s of p) isi[s] = (isi[s] ?? 0) + 1
  return isi
}

export const adaGanda = (p: Penempatan, sarang: number) => isiSarang(p, sarang).some((v) => v >= 2)

export interface HasilPencarian {
  readonly dicoba: number
  readonly denganGanda: number
  /** Penempatan pertama TANPA sarang ganda -- penyangkal klaim "pasti ada". */
  readonly penyangkal?: Penempatan
  readonly penyangkalKe?: number
  readonly terakhir: Penempatan
}

export const PERCOBAAN = 500

/** Coba hingga `percobaan` penempatan; berhenti di penyangkal pertama. */
export function cariPenyangkal(merpati: number, sarang: number, percobaan: number = PERCOBAAN, seed = 1): HasilPencarian {
  const rand = mulberry32(seed)
  let denganGanda = 0
  let terakhir: Penempatan = []
  for (let i = 0; i < percobaan; i++) {
    terakhir = tempatkan(merpati, sarang, rand, i % 2 === 1)
    if (adaGanda(terakhir, sarang)) denganGanda++
    else return { dicoba: i + 1, denganGanda, penyangkal: terakhir, penyangkalKe: i + 1, terakhir }
  }
  return { dicoba: percobaan, denganGanda, terakhir }
}

/**
 * STRUK kom.C24: argumen ingkaran (jembatan geo.G20 -- bukti tak-langsung,
 * dan X13 -- jika-maka). Urutan linear. Pengecoh: 'yang-mana' (miskonsepsi
 * #1: kesimpulan dikira menunjuk yang mana), 'coba' (pemeriksaan mesin
 * dikira bukti), 'terbalik' (dari sarang penuh ke jumlah merpati).
 */
export type IdPotonganMerpati = 'andaikan' | 'paling-banyak' | 'kontradiksi' | 'simpul' | 'yang-mana' | 'coba' | 'terbalik'
export const POTONGAN_MERPATI_SAH: readonly IdPotonganMerpati[] = ['andaikan', 'paling-banyak', 'kontradiksi', 'simpul']
export const POTONGAN_MERPATI_PENGECOH: readonly IdPotonganMerpati[] = ['yang-mana', 'coba', 'terbalik']

export type StatusArgumenMerpati = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

export function periksaArgumenMerpati(urutan: readonly IdPotonganMerpati[]): StatusArgumenMerpati {
  if (urutan.some((id) => POTONGAN_MERPATI_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!POTONGAN_MERPATI_SAH.every((id) => urutan.includes(id))) return 'kurang'
  return POTONGAN_MERPATI_SAH.every((id, i) => urutan[i] === id) ? 'benar' : 'urutan-salah'
}
