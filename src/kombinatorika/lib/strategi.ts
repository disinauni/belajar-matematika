import { hitungKombinasi } from './kelas-susunan.js'

/**
 * Domain kom.C28 -- memilih strategi. Satu keluarga soal: kode L digit
 * (0-9) yang memuat angka 7 "minimal m kali" / "tepat m kali". Tiga jalur:
 *   per kasus     -- pecah menurut banyaknya angka 7 (C04/C05),
 *   komplemen     -- semua dikurangi yang tidak memenuhi (C08),
 *   inklusi-eksklusi -- gabungan "digit ke-i adalah 7" (C23).
 * Korpus: "beberapa jalur memberi jawaban yang sama dan berbeda biayanya,
 * dan memilih adalah keterampilannya"; kesamaan jawaban adalah C17
 * dipakai sebagai alat pemeriksaan mandiri.
 */
export const tepat = (j: number, L: number) => hitungKombinasi(L, j) * 9 ** (L - j)

export interface Langkah {
  readonly teks: string
  readonly nilai: number
  /** tanda kontribusi ke total berjalan */
  readonly tanda: 1 | -1
}

export type IdJalur = 'per-kasus' | 'komplemen' | 'inklusi-eksklusi'

/** Langkah jalur untuk "minimal m angka 7 dari L digit". */
export function langkahJalur(jalur: IdJalur, m: number, L: number, lang: 'id' | 'en' = 'id'): readonly Langkah[] {
  const en = lang === 'en'
  if (jalur === 'per-kasus')
    return Array.from({ length: L - m + 1 }, (_, i) => {
      const j = m + i
      return { teks: `${en ? `exactly ${j} digit${j === 1 ? '' : 's'} 7` : `tepat ${j} angka 7`}: C(${L},${j}) × 9^${L - j} = ${tepat(j, L)}`, nilai: tepat(j, L), tanda: 1 as const }
    })
  if (jalur === 'komplemen')
    return [
      { teks: `${en ? 'all codes' : 'semua kode'}: 10^${L} = ${10 ** L}`, nilai: 10 ** L, tanda: 1 as const },
      ...Array.from({ length: m }, (_, j) => ({ teks: `${en ? `subtract exactly ${j} digit${j === 1 ? '' : 's'} 7` : `kurangi tepat ${j} angka 7`}: ${tepat(j, L)}`, nilai: tepat(j, L), tanda: -1 as const })),
    ]
  // inklusi-eksklusi hanya untuk m = 1: Σ (-1)^(i+1) C(L,i) 10^(L-i)
  return Array.from({ length: L }, (_, i) => {
    const t = i + 1
    const tanda = (t % 2 === 1 ? 1 : -1) as 1 | -1
    return { teks: `${tanda > 0 ? '+' : '−'} C(${L},${t}) × 10^${L - t} = ${hitungKombinasi(L, t) * 10 ** (L - t)}`, nilai: hitungKombinasi(L, t) * 10 ** (L - t), tanda }
  })
}

export const totalJalur = (l: readonly Langkah[]) => l.reduce((a, x) => a + x.tanda * x.nilai, 0)

/**
 * STRUK -- "memilih dan menyusun jalur". Bank berisi langkah ketiga jalur
 * untuk soal utama (L=4, minimal 1). Sah: memakai SEMUA potongan dari
 * TEPAT SATU jalur dalam urutan yang sah. Mencampur jalur ditolak.
 */
export type IdPotonganJalur =
  | 'k-semua' | 'k-tanpa' | 'k-kurang'
  | 'p-pecah' | 'p-lepas' | 'p-jumlah'
  | 'ie-tunggal' | 'ie-pasangan' | 'ie-sisa'

const URUTAN: Record<IdJalur, readonly (readonly IdPotonganJalur[])[]> = {
  komplemen: [['k-semua', 'k-tanpa', 'k-kurang'], ['k-tanpa', 'k-semua', 'k-kurang']],
  'per-kasus': [['p-pecah', 'p-lepas', 'p-jumlah'], ['p-lepas', 'p-pecah', 'p-jumlah']],
  'inklusi-eksklusi': [['ie-tunggal', 'ie-pasangan', 'ie-sisa']],
}
export const jalurPotongan = (id: IdPotonganJalur): IdJalur =>
  id.startsWith('k-') ? 'komplemen' : id.startsWith('p-') ? 'per-kasus' : 'inklusi-eksklusi'

export type StatusSusunJalur = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

/** 'ada-pengecoh' di sini berarti potongan dari jalur LAIN tercampur. */
export function periksaSusunJalur(urutan: readonly IdPotonganJalur[]): StatusSusunJalur {
  if (urutan.length === 0) return 'kurang'
  const jalur = new Set(urutan.map(jalurPotongan))
  if (jalur.size > 1) return 'ada-pengecoh'
  const j = [...jalur][0] as IdJalur
  const sah = URUTAN[j]
  if ((sah[0] as readonly IdPotonganJalur[]).some((id) => !urutan.includes(id))) return 'kurang'
  return sah.some((u) => u.every((id, i) => urutan[i] === id)) ? 'benar' : 'urutan-salah'
}

export const jalurDariSusunan = (urutan: readonly IdPotonganJalur[]): IdJalur | null =>
  urutan.length > 0 ? jalurPotongan(urutan[0] as IdPotonganJalur) : null
