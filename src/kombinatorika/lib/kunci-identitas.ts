import { SISWA, cacah } from './peluang-rasio.js'

/**
 * Domain kom.C35 -- pembilang dan penyebut wajib mencacah objek yang
 * sama. Dua keputusan identitas untuk percobaan C34 (2 dari 5 siswa):
 *  - C10 urutan: berurut / tak berurut;
 *  - C09 identitas: siswa dibedakan menurut NAMA, atau hanya menurut
 *    JENIS (putri/putra) -- yang kedua menghasilkan ruang yang TIDAK
 *    berpeluang sama (C33).
 * Kejadian: keduanya putri.
 */
export interface Keputusan {
  readonly berurut: boolean
  readonly menurutNama: boolean
}

export function cacahKeputusan(k: Keputusan, bagian: 'pembilang' | 'penyebut'): number {
  if (k.menurutNama) return cacah(k.berurut, bagian === 'pembilang' ? 'dua-putri' : undefined)
  // menurut jenis: PP, PL, (LP), LL
  if (bagian === 'pembilang') return 1
  return k.berurut ? 4 : 3
}

export function labelHasil(k: Keputusan, lang: 'id' | 'en' = 'id'): readonly string[] {
  if (k.menurutNama) return []
  const [P, L] = lang === 'en' ? ['girl', 'boy'] : ['putri', 'putra']
  return k.berurut ? [`(${P}, ${P})`, `(${P}, ${L})`, `(${L}, ${P})`, `(${L}, ${L})`] : [`{${P}, ${P}}`, `{${P}, ${L}}`, `{${L}, ${L}}`]
}

/** Sah = satu keputusan untuk keduanya DAN ruangnya berpeluang sama. */
export type StatusPasangan = 'sah' | 'tak-sepadan' | 'tak-berpeluang-sama'
export function statusPasangan(atas: Keputusan, bawah: Keputusan): StatusPasangan {
  if (atas.berurut !== bawah.berurut || atas.menurutNama !== bawah.menurutNama) return 'tak-sepadan'
  return atas.menurutNama ? 'sah' : 'tak-berpeluang-sama'
}

/** STRUK: "Saya mencacah siswa dibedakan menurut __, __, dan keputusan ini berlaku untuk __." */
export type Cakupan = 'pembilang' | 'penyebut' | 'keduanya'
export type StatusStrukIdentitas = 'benar' | 'cakupan' | 'jenis'
export function periksaStrukIdentitas(menurutNama: boolean, cakupan: Cakupan): StatusStrukIdentitas {
  if (cakupan !== 'keduanya') return 'cakupan'
  return menurutNama ? 'benar' : 'jenis'
}

export const BANYAK_SISWA = SISWA.length
