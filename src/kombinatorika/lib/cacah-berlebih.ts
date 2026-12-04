import { generateHimpunan } from './simetri.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C19 -- "pencacahan berlebih: kesalahan yang tak terlihat dari
 * jawabannya", penutup Zona Transisi ZT-C3. Korpus: "satu-satunya node di
 * rantai ini yang ISINYA adalah sebuah kesalahan: pencacahan berlebih
 * tidak menghasilkan jawaban yang tampak aneh, ia menghasilkan bilangan
 * yang wajar dan salah." Karena itu semua pemeriksaan di sini memecah
 * selisih MENURUT OBJEK -- objek mana terhitung berapa kali -- bukan
 * melaporkan satu angka.
 *
 * Soal: panitia k orang dari sekelompok orang, sebagian perempuan; syarat
 * "memuat minimal satu perempuan". Tiga cara mencacah:
 *  'perempuan-dulu' : pilih satu perempuan, lalu k-1 orang dari sisanya
 *                     -- BERLEBIH: panitia dengan j perempuan terhitung j kali.
 *  'komplemen'      : semua panitia dikurangi yang tanpa perempuan.
 *  'per-kasus'      : tepat 1 perempuan, tepat 2, ... -- kasus lepas.
 */

export type CaraPanitia = 'perempuan-dulu' | 'komplemen' | 'per-kasus'

export interface SoalPanitia {
  readonly n: number
  readonly perempuan: readonly number[]
  readonly k: number
}

export const kunciPanitia = (p: Kombinasi): string => p.join(',')

const memuatPerempuan = (p: Kombinasi, perempuan: readonly number[]) => p.some((i) => perempuan.includes(i))

/** Daftar panitia sebagaimana DIHASILKAN sebuah cara -- dengan pengulangan bila cara itu berlebih. */
export function daftarCara(cara: CaraPanitia, soal: SoalPanitia): readonly Kombinasi[] {
  const { n, perempuan, k } = soal
  const semua = generateHimpunan(n, k)
  if (cara === 'komplemen') return semua.filter((p) => memuatPerempuan(p, perempuan))
  if (cara === 'per-kasus') {
    const hasil: Kombinasi[] = []
    for (let j = 1; j <= k; j++) hasil.push(...semua.filter((p) => p.filter((i) => perempuan.includes(i)).length === j))
    return hasil
  }
  const hasil: Kombinasi[] = []
  for (const w of perempuan) {
    const sisa = Array.from({ length: n }, (_, i) => i).filter((i) => i !== w)
    for (const s of generateHimpunan(n - 1, k - 1)) hasil.push([w, ...s.map((i) => sisa[i] as number)].sort((a, b) => a - b))
  }
  return hasil
}

/** Himpunan yang benar: setiap panitia yang memuat minimal satu perempuan, sekali. */
export function panitiaSah(soal: SoalPanitia): readonly Kombinasi[] {
  return generateHimpunan(soal.n, soal.k).filter((p) => memuatPerempuan(p, soal.perempuan))
}

export interface RincianObjek {
  readonly panitia: Kombinasi
  /** Berapa kali cara itu menghasilkan panitia ini (0 = terlewat). */
  readonly kali: number
}

export interface HasilRincian {
  readonly cacahCara: number
  readonly cacahBenar: number
  readonly objek: readonly RincianObjek[]
  /** Objek yang dihasilkan cara padahal bukan anggota himpunan yang benar. */
  readonly asing: readonly Kombinasi[]
  readonly berlebih: number
  readonly terlewat: number
}

/** DRAG kom.C19: bandingkan daftar sebuah cara dengan pencacahan tuntas, dipecah per objek. */
export function rinciPerObjek(daftar: readonly Kombinasi[], sah: readonly Kombinasi[]): HasilRincian {
  const hitung = new Map<string, number>()
  for (const p of daftar) hitung.set(kunciPanitia(p), (hitung.get(kunciPanitia(p)) ?? 0) + 1)
  const kunciSah = new Set(sah.map(kunciPanitia))
  const objek = sah.map((p) => ({ panitia: p, kali: hitung.get(kunciPanitia(p)) ?? 0 }))
  const asing = [...new Set(daftar.map(kunciPanitia))].filter((x) => !kunciSah.has(x)).map((x) => (x === '' ? [] : x.split(',').map(Number)))
  return {
    cacahCara: daftar.length,
    cacahBenar: sah.length,
    objek,
    asing,
    berlebih: objek.reduce((a, o) => a + Math.max(0, o.kali - 1), 0),
    terlewat: objek.filter((o) => o.kali === 0).length,
  }
}

/**
 * STRUK kom.C19: "objek mana yang saya hitung lebih dari sekali, dan
 * berapa kali?". `isian` memetakan kunci panitia -> klaim siswa; kunci
 * yang tak diisi dianggap 1. Mengembalikan kunci yang klaimnya salah.
 */
export function periksaKelipatan(isian: Readonly<Record<string, number>>, rincian: HasilRincian): readonly string[] {
  return rincian.objek.filter((o) => (isian[kunciPanitia(o.panitia)] ?? 1) !== o.kali).map((o) => kunciPanitia(o.panitia))
}
