import { mulberry32 } from './rng.js'

/**
 * Instrumen STRUK: menyusun langkah-langkah pemilihan dari deskripsi
 * situasi (kom.C03) -- beda dari COCOK (uji keanggotaan pasangan tanpa
 * peduli urutan keseluruhan), STRUK menguji URUTAN TEPAT posisi-demi-posisi.
 */

/** Satu langkah pemilihan dalam skenario STRUK, mis. {id:'roti', label:'Pilih roti (2 pilihan)'}. */
export interface LangkahStruk {
  readonly id: string
  readonly label: string
}

/**
 * Acak urutan TAMPIL kartu langkah, deterministik lewat seed -- kalau
 * urutan benar kebetulan sudah jadi urutan tampil awal, instrumen jadi
 * trivial (siswa "menang" tanpa menyusun apa pun). Pola Fisher-Yates sama
 * dengan acak() privat di cocok-daun.ts -- sengaja diduplikasi kecil di
 * sini, bukan diekstrak ke rng.ts bersama, demi nol risiko regresi ke
 * cocok-daun.ts (kom.C02, sudah selesai & terverifikasi).
 */
export function acakLangkah(langkahBenar: readonly LangkahStruk[], seed: number): readonly LangkahStruk[] {
  const rand = mulberry32(seed)
  const hasil = [...langkahBenar]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as LangkahStruk
    hasil[i] = hasil[j] as LangkahStruk
    hasil[j] = tmp
  }
  return hasil
}

/** Exact match posisi-demi-posisi terhadap urutan id yang benar. */
export function periksaUrutanStruk(urutanKlik: readonly string[], langkahBenar: readonly LangkahStruk[]): boolean {
  if (urutanKlik.length !== langkahBenar.length) return false
  return urutanKlik.every((id, i) => id === langkahBenar[i]?.id)
}
