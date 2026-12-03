/** Satu kategori pilihan, mis. { label: 'Kemeja', options: ['Merah', 'Biru'] }. */
export interface Kategori {
  readonly label: string
  readonly options: readonly string[]
}

/**
 * Satu kombinasi = satu indeks opsi terpilih dari SETIAP kategori, dalam
 * urutan kategori yang sama seperti diberikan. [0, 2] atas kategori
 * [Kemeja, Celana] berarti Kemeja#0 + Celana#2.
 *
 * Representasi berbasis INDEKS (bukan label string) sengaja dipilih: ini
 * membuka jalan untuk "peraga daftar berkelompok" (node C09/C10 di korpus
 * riset -- pengelompokan menurut relasi kesetaraan, mis. permutasi yang
 * dianggap sama) nanti tanpa mengubah tipe inti ini. Perluasan itu TIDAK
 * dibangun di sini -- di luar cakupan C01.
 */
export type Kombinasi = readonly number[]

export type FailureReason = 'incomplete' | 'has-duplicates'

export interface CheckResult {
  readonly correct: boolean
  readonly reason?: FailureReason
  readonly detail?: string
  readonly totalExpected: number
  readonly missingCount: number
  readonly duplicateCount: number
  /** Isi lengkap -- dipakai test & keputusan UI; UI TIDAK menampilkan isi ini ke siswa. */
  readonly missing: readonly Kombinasi[]
  readonly duplicates: readonly Kombinasi[]
}

export interface BatasTuntasTerlampaui {
  readonly kind: 'batas-tuntas-terlampaui'
  readonly ukuran: number
  readonly batas: number
}

export function isBatasTuntasTerlampaui(x: unknown): x is BatasTuntasTerlampaui {
  return (
    typeof x === 'object' &&
    x !== null &&
    (x as { kind?: unknown }).kind === 'batas-tuntas-terlampaui'
  )
}

/** Satu penanda "lubang" di antara entri klaim yang terurut -- lihat deteksi-lubang.ts. */
export interface LubangInfo {
  /** Indeks di daftar klaim TERURUT sebelum lubang ini. -1 = lubang sebelum entri pertama. */
  readonly setelahIndeks: number
  /** Berapa kombinasi sah ada di rentang ini -- isinya TIDAK diungkap. */
  readonly jumlahHilangDiRentangIni: number
}
