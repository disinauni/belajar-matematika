import { hitungDenganPengembalian } from './pengambilan.js'

/**
 * Domain kom.C08 -- mencacah "paling sedikit satu" lewat komplemen semesta.
 * n^k (hitungSemesta) dan (n-m)^k (hitungTidakMemenuhi) memakai ULANG
 * hitungDenganPengembalian (kom.C06) -- bukan kebetulan: pelemparan dadu
 * berulang ADALAH pengambilan-dengan-pengembalian, C08 tidak menciptakan
 * mesin hitung baru untuk itu.
 *
 * Tidak divalidasi runtime (konsisten disiplin repo -- lih. pengambilan.ts
 * "n<=0 atau k negatif tidak divalidasi bermakna"): 0 <= banyakSisiDicari
 * <= sisiDadu. Skenario konten selalu memenuhi ini; tidak ada jalur UI yang
 * bisa melanggarnya.
 */
export interface KriteriaDadu {
  readonly sisiDadu: number
  readonly banyakLemparan: number
  readonly banyakSisiDicari: number
}

/** sisiDadu ^ banyakLemparan -- seluruh hasil yang mungkin. */
export function hitungSemesta(k: KriteriaDadu): number {
  return hitungDenganPengembalian({ n: k.sisiDadu, k: k.banyakLemparan })
}

/**
 * (sisiDadu - banyakSisiDicari) ^ banyakLemparan -- komplemen: tak satu
 * pun lemparan menunjukkan sisi target.
 */
export function hitungTidakMemenuhi(k: KriteriaDadu): number {
  return hitungDenganPengembalian({ n: k.sisiDadu - k.banyakSisiDicari, k: k.banyakLemparan })
}

/**
 * semesta - tidakMemenuhi -- TIDAK dihitung langsung dari rumus gabungan/
 * kombinatorik lain; harus lewat pengurangan eksplisit supaya OPERASI ini
 * sendiri (bukan cuma hasilnya) yang diajarkan -- lihat miskonsepsi #4
 * (hasil komplemen dikurangkan dari angka yang bukan cacah semesta).
 */
export function hitungMemenuhi(k: KriteriaDadu): number {
  return hitungSemesta(k) - hitungTidakMemenuhi(k)
}
