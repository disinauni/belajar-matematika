/**
 * Domain kom.C04: BUKAN Kategori/Kombinasi (types.ts, domain daftar-kombinasi
 * C01-C03) -- di sini "himpunan" berarti kumpulan bilangan konkret dari
 * semesta kecil tetap, dan yang dihitung adalah UKURAN gabungan/irisannya,
 * bukan daftar hasil pilihan. Anggota didaftar eksplisit sebagai literal
 * (bukan predikat dievaluasi hidup) -- skenario "genap 1-10" dst. adalah
 * data di content/, bukan logika di sini.
 */
export interface DuaHimpunan {
  readonly labelA: string
  readonly labelB: string
  readonly anggotaA: readonly number[]
  readonly anggotaB: readonly number[]
}

export type WilayahHimpunan = 'hanya-a' | 'keduanya' | 'hanya-b'

/**
 * Rincian wilayah Venn -- satu sumber kebenaran dipakai VennDiagram (render +
 * hitung wilayah) DAN SortirHimpunanExercise (bank chip = gabungan, kunci
 * jawaban lewat wilayahAnggota). Tiap daftar wilayah terurut angka menaik
 * (bukan urutan input) supaya tampilan & kunci jawaban deterministik lepas
 * dari urutan penulisan di content/.
 */
export interface RincianHimpunan {
  readonly hanyaA: readonly number[]
  readonly keduanya: readonly number[]
  readonly hanyaB: readonly number[]
  readonly gabungan: readonly number[]
  readonly ukuranA: number
  readonly ukuranB: number
  readonly ukuranIrisan: number
  readonly ukuranGabungan: number
  readonly jumlahNaif: number
}

const naik = (a: number, b: number) => a - b

/**
 * Dedupe tiap sisi lewat Set sebelum operasi (defensif -- himpunan sejatinya
 * tak boleh berulang, tapi content salah ketik tidak boleh diam-diam
 * menggandakan hitungan). Murni aritmetika array, tidak pernah throw.
 */
export function rincikanHimpunan(dua: DuaHimpunan): RincianHimpunan {
  const setA = new Set(dua.anggotaA)
  const setB = new Set(dua.anggotaB)

  const hanyaA: number[] = []
  const keduanya: number[] = []
  for (const a of setA) {
    if (setB.has(a)) keduanya.push(a)
    else hanyaA.push(a)
  }
  const hanyaB = [...setB].filter((b) => !setA.has(b))

  hanyaA.sort(naik)
  keduanya.sort(naik)
  hanyaB.sort(naik)

  const gabungan = [...hanyaA, ...keduanya, ...hanyaB].sort(naik)

  return {
    hanyaA,
    keduanya,
    hanyaB,
    gabungan,
    ukuranA: setA.size,
    ukuranB: setB.size,
    ukuranIrisan: keduanya.length,
    ukuranGabungan: gabungan.length,
    jumlahNaif: setA.size + setB.size,
  }
}

/**
 * Wilayah SATU anggota gabungan -- helper kecil yang dipakai
 * periksaSortirHimpunan sebagai kunci jawaban per chip, dipisah dari
 * rincikanHimpunan supaya testable sendiri tanpa membangun objek penuh
 * tiap kali mengecek satu nilai.
 */
export function wilayahAnggota(rincian: RincianHimpunan, nilai: number): WilayahHimpunan | undefined {
  if (rincian.hanyaA.includes(nilai)) return 'hanya-a'
  if (rincian.keduanya.includes(nilai)) return 'keduanya'
  if (rincian.hanyaB.includes(nilai)) return 'hanya-b'
  return undefined
}
