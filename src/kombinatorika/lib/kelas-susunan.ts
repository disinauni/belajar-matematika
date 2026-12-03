import { mulberry32 } from './rng.js'
import { hitungFaktorial, hitungPermutasiR } from './faktorial.js'
import { generateSemuaSusunan, kunciSetUrutan } from './susunan.js'

/**
 * Domain kom.C14 -- "kombinasi: dibagi k! karena tiap himpunan tercacah k!
 * kali". Anggota terakhir Zona Transisi ZT-C2 (C09, C10, C14): C09/C10
 * menetapkan relasi "dianggap sama", C14 mencacah KELASNYA dengan membagi
 * ukuran kelas. Rezim TR: PS->PM, aktivitas membuktikan.
 *
 * Inti korpus: pembagian dengan k! sah HANYA karena setiap kelompok
 * berukuran sama persis -- dan siswa harus ditanya kenapa. Karena itu modul
 * ini selalu MENGUKUR kelompok lewat enumerasi nyata (generateSemuaSusunan,
 * kom.C10) dan melaporkan terkecil & terbesar, tak pernah mengandaikan
 * ukurannya dari rumus.
 *
 * Utang luar mat.N07 (keputusan 2026-12-02: dibayar di lesson): pembagian
 * di sini dibaca KUOTITIF -- "berapa kelompok berisi k! yang muat dalam
 * P(n,k)" -- bukan partitif ("P(n,k) dibagi rata ke k! orang").
 */

/** Batas tuntas DRAG korpus: "mesin membangkitkan seluruh susunan untuk n <= 7". */
export const BATAS_N_TUNTAS = 7

export interface HasilUkurKelompok {
  readonly jumlahSusunan: number
  readonly jumlahKelompok: number
  readonly terkecil: number
  readonly terbesar: number
}

/**
 * Enumerasi seluruh P(n,k) susunan, kelompokkan menurut himpunan anggotanya
 * (urutan diabaikan), ukur tiap kelompok. Input di luar 1<=k<=n<=BATAS_N_TUNTAS
 * -> semua nol (degenerate, tak pernah throw).
 */
export function ukurKelompok(n: number, k: number): HasilUkurKelompok {
  if (n > BATAS_N_TUNTAS || k < 1 || k > n) return { jumlahSusunan: 0, jumlahKelompok: 0, terkecil: 0, terbesar: 0 }
  const ukuran = new Map<string, number>()
  const semua = generateSemuaSusunan(n, k)
  for (const s of semua) {
    const kunci = kunciSetUrutan(s)
    ukuran.set(kunci, (ukuran.get(kunci) ?? 0) + 1)
  }
  const nilai = [...ukuran.values()]
  return {
    jumlahSusunan: semua.length,
    jumlahKelompok: nilai.length,
    terkecil: Math.min(...nilai),
    terbesar: Math.max(...nilai),
  }
}

/** Klaim "setiap kelompok berukuran `klaim`" benar iff terkecil = terbesar = klaim. */
export function periksaKlaimUkuran(klaim: number, hasil: HasilUkurKelompok): boolean {
  return hasil.jumlahKelompok > 0 && hasil.terkecil === klaim && hasil.terbesar === klaim
}

/** C(n,k) lewat pembagian kuotitif P(n,k) / k!. Di luar 0<=k<=n -> 0. */
export function hitungKombinasi(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  return hitungPermutasiR(n, k) / hitungFaktorial(k)
}

/** Seluruh (n,k) dengan 1<=k<=n<=batasN yang C(n,k) = target -- dipakai MANIP & test. */
export function pasanganDenganKombinasi(target: number, batasN: number): readonly (readonly [number, number])[] {
  const hasil: [number, number][] = []
  for (let n = 1; n <= batasN; n++)
    for (let k = 1; k <= n; k++) if (hitungKombinasi(n, k) === target) hasil.push([n, k])
  return hasil
}

/**
 * Instrumen STRUK kom.C14: menyusun argumen "cacah susunan = cacah
 * himpunan × k!" dari potongan. PREDIKAT (presedan STRUK C07), bukan
 * exact-match: dua premis (susun-k, partisi) saling bebas dan boleh
 * bertukar; kesimpulan harus menyusul premisnya. Tiga pengecoh menyasar
 * miskonsepsi korpus: pembagian sebagai mantra, dibagi n!, dikali k!.
 */
export type IdPotonganArgumen = 'susun-k' | 'partisi' | 'sama-besar' | 'total' | 'bagi' | 'mantra' | 'bagi-n' | 'kali-k'

export const POTONGAN_SAH: readonly IdPotonganArgumen[] = ['susun-k', 'partisi', 'sama-besar', 'total', 'bagi']
export const POTONGAN_PENGECOH: readonly IdPotonganArgumen[] = ['mantra', 'bagi-n', 'kali-k']

export type StatusArgumen = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

export function periksaArgumenKelas(urutan: readonly IdPotonganArgumen[]): StatusArgumen {
  if (urutan.some((id) => POTONGAN_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!POTONGAN_SAH.every((id) => urutan.includes(id))) return 'kurang'
  const pos = (id: IdPotonganArgumen) => urutan.indexOf(id)
  const sah =
    pos('sama-besar') > pos('susun-k') &&
    pos('sama-besar') > pos('partisi') &&
    pos('total') > pos('sama-besar') &&
    pos('bagi') > pos('total')
  return sah ? 'benar' : 'urutan-salah'
}

/**
 * Acak urutan tampil potongan STRUK. Duplikasi sengaja pola shuffle
 * per-modul (presedan cocok-daun.ts / struk-langkah.ts / faktorial.ts).
 */
export function acakPotongan<T>(potongan: readonly T[], seed: number): readonly T[] {
  const rand = mulberry32(seed)
  const hasil = [...potongan]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as T
    hasil[i] = hasil[j] as T
    hasil[j] = tmp
  }
  return hasil
}
