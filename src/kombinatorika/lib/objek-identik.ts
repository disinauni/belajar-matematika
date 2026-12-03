import { hitungFaktorial } from './faktorial.js'
import { generateSemuaSusunan } from './susunan.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C16 -- "permutasi dengan objek identik". Korpus: rumus ini
 * BUKAN benda baru, melainkan C14 dijalankan berulang -- satu pembagian
 * k! untuk TIAP kelompok huruf kembar, jadi pembaginya hasil kali beberapa
 * faktorial. Miskonsepsi utama: membagi dengan banyaknya huruf kembar (3)
 * alih-alih faktorialnya (3!) -- kesalahan yang untuk dua huruf kembar
 * tidak menghasilkan perbedaan (2 = 2!) dan karena itu bertahan sampai ada
 * tiga.
 *
 * Kata direpresentasikan sebagai string huruf kapital; tiap posisi huruf
 * adalah satu "salinan" berindeks, supaya peraga bisa menampilkan A₁ A₂
 * sebelum keduanya dianggap identik.
 */

/** Huruf-huruf kata, dinormalisasi ke kapital, hanya A-Z. */
export function hurufKata(kata: string): readonly string[] {
  return [...kata.toUpperCase()].filter((c) => c >= 'A' && c <= 'Z')
}

/** Frekuensi tiap huruf, urutan kemunculan pertama. */
export function frekuensiHuruf(kata: string): readonly { readonly huruf: string; readonly cacah: number }[] {
  const m = new Map<string, number>()
  for (const h of hurufKata(kata)) m.set(h, (m.get(h) ?? 0) + 1)
  return [...m.entries()].map(([huruf, cacah]) => ({ huruf, cacah }))
}

/** Hanya huruf yang muncul >= 2 kali -- satu-satunya yang menyumbang faktor pembagi. */
export function kelompokKembar(kata: string): readonly { readonly huruf: string; readonly cacah: number }[] {
  return frekuensiHuruf(kata).filter((f) => f.cacah >= 2)
}

/** Π f! atas huruf kembar (huruf tunggal menyumbang 1! = 1). */
export function hitungPembagi(kata: string): number {
  return kelompokKembar(kata).reduce((acc, f) => acc * hitungFaktorial(f.cacah), 1)
}

/** n! / Π f! -- banyak susunan berbeda huruf-huruf kata. Kata kosong -> 1. */
export function hitungSusunanIdentik(kata: string): number {
  return hitungFaktorial(hurufKata(kata).length) / hitungPembagi(kata)
}

/** Indeks salinan tiap posisi: "ABA" -> [1,1,2] (A pertama = A₁, B = B₁, A kedua = A₂). */
export function indeksSalinan(kata: string): readonly number[] {
  const hitung = new Map<string, number>()
  return hurufKata(kata).map((h) => {
    const i = (hitung.get(h) ?? 0) + 1
    hitung.set(h, i)
    return i
  })
}

export interface KelompokIdentik {
  readonly kata: string
  readonly anggota: readonly Kombinasi[]
}

/**
 * Batas enumerasi peraga: n! susunan untuk n <= 6 (720). Di atas itu
 * peraga tak dipakai -- MANIP/NUM memakai rumus yang sudah diuji silang.
 */
export const BATAS_HURUF_ENUMERASI = 6

/**
 * Seluruh n! susunan posisi (permutasi indeks salinan). identik=false: tiap
 * susunan kelompok sendiri. identik=true: dikelompokkan menurut kata yang
 * terbaca (huruf kembar tak dibedakan). Selalu lewat enumerasi.
 */
export function kelompokkanSusunanKata(kata: string, identik: boolean): readonly KelompokIdentik[] {
  const huruf = hurufKata(kata)
  if (huruf.length === 0 || huruf.length > BATAS_HURUF_ENUMERASI) return []
  const m = new Map<string, Kombinasi[]>()
  for (const s of generateSemuaSusunan(huruf.length, huruf.length)) {
    const kunci = identik ? s.map((i) => huruf[i]).join('') : s.join(',')
    const a = m.get(kunci)
    if (a) a.push(s)
    else m.set(kunci, [s])
  }
  return [...m.values()].map((anggota) => ({
    kata: (anggota[0] as Kombinasi).map((i) => huruf[i]).join(''),
    anggota,
  }))
}

/**
 * STRUK kom.C16: menyusun pembagi kelompok demi kelompok dari bank chip.
 * Chip berupa {nilai, faktorial}: "3!" = {3,true}, "3" = {3,false}.
 */
export interface ChipPembagi {
  readonly id: string
  readonly nilai: number
  readonly faktorial: boolean
}

export type StatusPembagi = 'benar' | 'bukan-faktorial' | 'digabung' | 'kurang' | 'salah'

export function periksaPembagi(dipilih: readonly ChipPembagi[], kata: string): StatusPembagi {
  const kembar = kelompokKembar(kata)
  if (dipilih.some((c) => !c.faktorial && kembar.some((k) => k.cacah === c.nilai))) return 'bukan-faktorial'
  const totalKembar = kembar.reduce((a, k) => a + k.cacah, 0)
  if (kembar.length >= 2 && dipilih.some((c) => c.faktorial && c.nilai === totalKembar)) return 'digabung'
  const perlu = kembar.map((k) => k.cacah).sort((a, b) => a - b)
  const ada = dipilih.filter((c) => c.faktorial && c.nilai >= 2).map((c) => c.nilai).sort((a, b) => a - b)
  if (dipilih.some((c) => !c.faktorial) || ada.some((v) => !perlu.includes(v))) return 'salah'
  if (ada.length !== perlu.length || ada.some((v, i) => v !== perlu[i])) return ada.length < perlu.length ? 'kurang' : 'salah'
  return 'benar'
}
