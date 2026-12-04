import { checkEkspresiMode } from './sym/check-expression.js'
import type { CheckResult, ExpectedExpression } from './sym/types.js'

/**
 * Domain kom.C21 -- bukti kombinatorial vs bukti aljabar untuk identitas
 * yang sama: rekurensi Pascal C20 (korpus: "C21 kemudian mengambil kedua
 * jalur itu sebagai bahannya").
 *
 * SYM sisi aljabar -- korpus literal: mode ekspresi, domain_uji
 * 0 <= k <= n (n cacah), titik_kritis [k = 0, k = n]. n dimulai dari 1:
 * di n = 0 ruas kiri memuat (n-1)! yang memang tak bermakna, dan rekurensi
 * Pascal tidak berbicara tentang baris 0.
 */

export const BATAS_N_SYM = 8
const CACAH_1 = Array.from({ length: BATAS_N_SYM }, (_, i) => i + 1)
const CACAH_0 = [0, ...CACAH_1]

export const SYM_PASCAL: ExpectedExpression = {
  mode: 'ekspresi',
  answerKey: 'n!/(k!(n-k)!)',
  domainUji: { n: { kind: 'discrete', values: CACAH_1 }, k: { kind: 'discrete', values: CACAH_0 } },
  kendala: [{ kind: 'kurang-sama', kiri: 'k', kanan: 'n' }],
  titikKritis: [{ k: 0 }, { k: 'n' }],
}

export type StatusSymPascal = 'benar' | 'tepi-tak-bermakna' | 'tidak-setara' | 'tak-terbaca' | 'peubah-asing'

export interface HasilSymPascal {
  readonly status: StatusSymPascal
  readonly hasil: CheckResult
}

/**
 * Memeriksa satu pecahan siswa. 'tepi-tak-bermakna' = jawaban tak
 * terdefinisi di k = 0 atau k = n padahal C(n,k) terdefinisi di sana --
 * jejak bentuk faktorial C(n-1,k-1) / C(n-1,k) yang dipakai tanpa syarat
 * (miskonsepsi #4 korpus, "kembaran diskret dari SYM.titik_kritis").
 */
export function periksaSymPascal(input: string): HasilSymPascal {
  const hasil = checkEkspresiMode(input, SYM_PASCAL)
  if (hasil.correct) return { status: 'benar', hasil }
  if (hasil.reason === 'parse-error-input') return { status: 'tak-terbaca', hasil }
  if (hasil.reason === 'peubah-asing') return { status: 'peubah-asing', hasil }
  const t = hasil.titikGagal
  if (hasil.reason === 'undefined-mismatch' && t && (t.k === 0 || t.k === t.n)) return { status: 'tepi-tak-bermakna', hasil }
  return { status: 'tidak-setara', hasil }
}

/**
 * STRUK bukti aljabar -- urutan linear (tiap langkah bergantung pada yang
 * sebelumnya). Pengecoh: 'cek-numerik' (miskonsepsi #3: dicek untuk
 * beberapa n dianggap terbukti) dan 'coret-k' (pencoretan yang tak sah).
 */
export type IdLangkahAljabar = 'syarat' | 'tulis' | 'samakan' | 'jumlah' | 'simpul' | 'cek-numerik' | 'coret-k'
export const LANGKAH_ALJABAR_SAH: readonly IdLangkahAljabar[] = ['syarat', 'tulis', 'samakan', 'jumlah', 'simpul']
export const LANGKAH_ALJABAR_PENGECOH: readonly IdLangkahAljabar[] = ['cek-numerik', 'coret-k']

export type StatusBuktiAljabar = 'benar' | 'ada-pengecoh' | 'kurang' | 'urutan-salah'

export function periksaBuktiAljabar(urutan: readonly IdLangkahAljabar[]): StatusBuktiAljabar {
  if (urutan.some((id) => LANGKAH_ALJABAR_PENGECOH.includes(id))) return 'ada-pengecoh'
  if (!LANGKAH_ALJABAR_SAH.every((id) => urutan.includes(id))) return 'kurang'
  return LANGKAH_ALJABAR_SAH.every((id, i) => urutan[i] === id) ? 'benar' : 'urutan-salah'
}
