import { generateHimpunan, komplemen } from './simetri.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C18 -- "argumen bijektif: memasangkan, bukan menghitung",
 * anggota kedua Zona Transisi ZT-C3. Objek jawabannya SEBUAH PEMETAAN
 * (korpus: "alasan utama cabang ini dipetakan sekarang"). Korpus §4.4:
 * pemetaan "dapat dieksekusi, dan sekali dieksekusi ia diverifikasi oleh
 * mesin yang sudah ada dengan biaya yang sama seperti DRAG biasa" --
 * aturan dijalankan atas SELURUH himpunan untuk n kecil, lalu diperiksa
 * satu-satu (injektif) dan pada (surjektif).
 *
 * Domain DRAG: himpunan k orang dari n (kiri) -> himpunan n-k orang (kanan).
 */

/** Hasil pemeriksaan sebuah pemasangan yang digambar (daftar garis kiri->kanan). */
export interface HasilPemasangan {
  /** Objek kiri dengan 0 garis atau >= 2 garis -- belum jadi aturan untuk setiap objek. */
  readonly kiriTidakTunggal: readonly number[]
  /** Objek kanan tanpa garis -- gagal "pada" (menyisakan). */
  readonly kananKosong: readonly number[]
  /** Objek kanan dengan >= 2 garis -- gagal "satu-satu" (menabrak). */
  readonly kananGanda: readonly number[]
  readonly bijeksi: boolean
}

export function periksaPemasangan(garis: readonly (readonly [number, number])[], jumlahKiri: number, jumlahKanan: number): HasilPemasangan {
  const derajatKiri = new Array<number>(jumlahKiri).fill(0)
  const derajatKanan = new Array<number>(jumlahKanan).fill(0)
  for (const [a, b] of garis) {
    if (a >= 0 && a < jumlahKiri) derajatKiri[a] = (derajatKiri[a] ?? 0) + 1
    if (b >= 0 && b < jumlahKanan) derajatKanan[b] = (derajatKanan[b] ?? 0) + 1
  }
  const idx = (arr: number[], p: (d: number) => boolean) => arr.flatMap((d, i) => (p(d) ? [i] : []))
  const kiriTidakTunggal = idx(derajatKiri, (d) => d !== 1)
  const kananKosong = idx(derajatKanan, (d) => d === 0)
  const kananGanda = idx(derajatKanan, (d) => d >= 2)
  return {
    kiriTidakTunggal,
    kananKosong,
    kananGanda,
    bijeksi: kiriTidakTunggal.length === 0 && kananKosong.length === 0 && kananGanda.length === 0,
  }
}

/**
 * Aturan pemasangan yang bisa dipilih siswa (korpus: "aturan ... hanya bisa
 * dijalankan mesin kalau siswa memilih dari daftar aturan"). Dua bijeksi --
 * satu alami, satu sengaja TIDAK alami (miskonsepsi #3: "pemasangan dikira
 * harus alami") -- dan dua yang gagal.
 */
export type IdAturan = 'komplemen' | 'geser-komplemen' | 'tambah-pertama' | 'komplemen-ana-budi'

export function terapkanAturan(id: IdAturan, s: Kombinasi, n: number, k: number): Kombinasi {
  const urut = (x: Iterable<number>) => [...x].sort((a, b) => a - b)
  switch (id) {
    case 'komplemen':
      return komplemen(s, n)
    case 'geser-komplemen':
      return komplemen(urut(s.map((i) => (i + 1) % n)), n)
    case 'tambah-pertama': {
      const t = new Set(s)
      for (let i = 0; t.size < n - k && i < n; i++) t.add(i)
      const hasil = urut(t)
      return hasil.slice(0, n - k)
    }
    case 'komplemen-ana-budi': {
      const c = komplemen(s, n)
      return c.includes(0) && !c.includes(1) ? urut([...c.filter((i) => i !== 0), 1]) : c
    }
  }
}

export interface HasilUjiAturan {
  readonly bijeksi: boolean
  readonly diuji: number
  readonly kasusGagal: number
  readonly contoh?: {
    readonly n: number
    readonly k: number
    /** Dua objek kiri berbeda yang dipetakan ke objek kanan yang sama. */
    readonly tabrakan?: readonly [Kombinasi, Kombinasi, Kombinasi]
    /** Objek kanan yang tak dipasangkan dengan apa pun. */
    readonly tersisa?: Kombinasi
  }
}

export const BATAS_N_BIJEKSI = 6

/** Jalankan aturan di seluruh 1<=k<n, 2<=n<=batasN; periksa satu-satu dan pada. */
export function ujiAturanTuntas(id: IdAturan, batasN: number = BATAS_N_BIJEKSI): HasilUjiAturan {
  let diuji = 0
  let kasusGagal = 0
  let contoh: HasilUjiAturan['contoh']
  for (let n = 2; n <= batasN; n++)
    for (let k = 1; k < n; k++) {
      diuji++
      const kanan = generateHimpunan(n, n - k)
      const kunciKanan = new Set(kanan.map((h) => h.join(',')))
      const pertama = new Map<string, Kombinasi>()
      let tabrakan: [Kombinasi, Kombinasi, Kombinasi] | undefined
      for (const s of generateHimpunan(n, k)) {
        const t = terapkanAturan(id, s, n, k)
        const kt = t.join(',')
        if (!kunciKanan.has(kt)) continue
        const lama = pertama.get(kt)
        if (lama) tabrakan ??= [lama, s, t]
        else pertama.set(kt, s)
      }
      const tersisa = kanan.find((h) => !pertama.has(h.join(',')))
      if (tabrakan || tersisa) {
        kasusGagal++
        contoh ??= { n, k, ...(tabrakan ? { tabrakan } : {}), ...(tersisa ? { tersisa } : {}) }
      }
    }
  return contoh ? { bijeksi: false, diuji, kasusGagal, contoh } : { bijeksi: true, diuji, kasusGagal }
}

/**
 * STRUK kom.C18: menyusun pernyataan bijeksi dari potongan. Predikat:
 * 'setiap' < 'aturan' < {'tak-tabrak','tak-sisa'} (bebas urutan) < 'simpul'.
 * Pengecoh: 'contoh' (miskonsepsi #1: cukup beberapa contoh) dan
 * 'cukup-tabrak' (miskonsepsi #2: satu-satu tanpa pada -> membuktikan <=).
 */
export type IdPotonganBijeksi = 'setiap' | 'aturan' | 'tak-tabrak' | 'tak-sisa' | 'simpul' | 'contoh' | 'cukup-tabrak'
export const POTONGAN_BIJEKSI_SAH: readonly IdPotonganBijeksi[] = ['setiap', 'aturan', 'tak-tabrak', 'tak-sisa', 'simpul']
export const POTONGAN_BIJEKSI_PENGECOH: readonly IdPotonganBijeksi[] = ['contoh', 'cukup-tabrak']

export type StatusArgumenBijeksi = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

export function periksaArgumenBijeksi(urutan: readonly IdPotonganBijeksi[]): StatusArgumenBijeksi {
  if (urutan.some((id) => POTONGAN_BIJEKSI_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!POTONGAN_BIJEKSI_SAH.every((id) => urutan.includes(id))) return 'kurang'
  const p = (id: IdPotonganBijeksi) => urutan.indexOf(id)
  const sah =
    p('setiap') < p('aturan') &&
    p('aturan') < p('tak-tabrak') &&
    p('aturan') < p('tak-sisa') &&
    p('simpul') > p('tak-tabrak') &&
    p('simpul') > p('tak-sisa')
  return sah ? 'benar' : 'urutan-salah'
}
