import { mulberry32 } from './rng.js'
import type { Kategori, Kombinasi } from './types.js'

/**
 * Domain kom.C09 -- "objek dapat dibedakan vs tidak dapat dibedakan" adalah
 * KEPUTUSAN PEMODELAN, bukan sifat fisik benda. `types.ts` sudah lama
 * mengantisipasi node ini: representasi indeks `Kombinasi` sengaja dipilih
 * "supaya perluasan ke peraga daftar berkelompok (node C09/C10 -- pengelompokan
 * menurut relasi kesetaraan) nanti tidak perlu mengubah tipe inti ini". Modul
 * ini adalah realisasi persis niat itu: `bernama[i]` menyatakan keputusan
 * "kategori ke-i dianggap dibedakan?" per kategori, dan mengubahnya
 * mengelompokkan ulang `Kombinasi` yang sama menurut relasi kesetaraan baru.
 */

/** Produk kosong = 1, mirror konvensi hitungTotalPerkalian (aturan-perkalian.ts). */
export function hitungBarisEfektif(kategori: readonly Kategori[], bernama: readonly boolean[]): number {
  return kategori.reduce((acc, k, i) => acc * ((bernama[i] ?? true) ? k.options.length : 1), 1)
}

/**
 * Kunci OPAK untuk pengelompokan -- terpisah dari labelEfektif (tampilan),
 * mirror pemisahan kombinasiKey/labelKombinasi di kombinasi.ts. Kategori
 * tak-bernama diberi placeholder '_' yang sama untuk semua opsinya (bukan
 * indeks aslinya) sehingga kombinasi yang berbeda hanya di kategori itu
 * berbagi kunci -- itulah "pengelompokan menurut relasi kesetaraan".
 */
export function kunciEfektif(kombinasi: Kombinasi, bernama: readonly boolean[]): string {
  return kombinasi.map((idx, i) => ((bernama[i] ?? true) ? String(idx) : '_')).join(',')
}

/** "Merah + Hitam" (bernama) atau "Kemeja + Hitam" (tak bernama, placeholder = label kategori sendiri). */
export function labelEfektif(kombinasi: Kombinasi, kategori: readonly Kategori[], bernama: readonly boolean[]): string {
  return kombinasi
    .map((idx, i) => {
      const kat = kategori[i]
      if (!kat) return '?'
      return (bernama[i] ?? true) ? (kat.options[idx] ?? '?') : kat.label
    })
    .join(' + ')
}

export interface KelompokIdentitas {
  readonly labelEfektif: string
  readonly anggota: readonly Kombinasi[]
}

/**
 * Mengelompokkan `semuaKombinasi` menurut kunciEfektif, urutan first-seen
 * dipertahankan (Map insertion order). Panjang hasil = "jumlah baris efektif"
 * yang terlihat siswa setelah identitas kategori tertentu dicabut -- inilah
 * mekanisme "6 -> 3" pada peraga dan "20 -> 10" pada MANIP.
 */
export function kelompokkanIdentitas(
  semuaKombinasi: readonly Kombinasi[],
  kategori: readonly Kategori[],
  bernama: readonly boolean[],
): readonly KelompokIdentitas[] {
  const kelompok = new Map<string, Kombinasi[]>()
  for (const k of semuaKombinasi) {
    const kunci = kunciEfektif(k, bernama)
    const anggota = kelompok.get(kunci)
    if (anggota) {
      anggota.push(k)
    } else {
      kelompok.set(kunci, [k])
    }
  }
  return [...kelompok.entries()].map(([, anggota]) => ({
    labelEfektif: labelEfektif(anggota[0] as Kombinasi, kategori, bernama),
    anggota,
  }))
}

/**
 * Instrumen COCOK kom.C09: situasi <-> verdict ("dibedakan/tidak" + cacah).
 * Duplikasi sengaja pola shuffle+cocok dari cocok-daun.ts (presedan yang
 * sama juga dipakai struk-langkah.ts, sortir-himpunan.ts) -- bentuk pasangan
 * beda (situasi/verdict, bukan daun/deskripsi), jadi tipe baru, bukan reuse.
 */
export interface PasanganIdentitas {
  readonly id: string
  readonly situasi: string
  readonly verdict: string
}

export interface KartuSituasi {
  readonly id: string
  readonly teks: string
}

export interface KartuVerdict {
  readonly id: string
  readonly teks: string
}

export interface SoalCocokIdentitas {
  readonly situasi: readonly KartuSituasi[]
  readonly verdict: readonly KartuVerdict[]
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

export function buatSoalCocokIdentitas(pasangan: readonly PasanganIdentitas[], seed: number): SoalCocokIdentitas {
  const randSituasi = mulberry32(seed)
  const randVerdict = mulberry32(seed + 1)
  const situasi = acak(pasangan, randSituasi).map(({ id, situasi }) => ({ id, teks: situasi }))
  const verdict = acak(pasangan, randVerdict).map(({ id, verdict }) => ({ id, teks: verdict }))
  return { situasi, verdict }
}

export function semuaPasanganCocokIdentitas(pasangan: readonly PasanganIdentitas[], terkunci: ReadonlySet<string>): boolean {
  return pasangan.length > 0 && terkunci.size === pasangan.length
}
