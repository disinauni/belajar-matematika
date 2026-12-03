import { generateSemuaKombinasi, DEFAULT_BATAS_TUNTAS } from './generate-kombinasi.js'
import { kombinasiKey } from './kombinasi.js'
import { isBatasTuntasTerlampaui } from './types.js'
import type { BatasTuntasTerlampaui, CheckResult, Kategori, Kombinasi } from './types.js'

/**
 * Mesin instrumen DRAG (cakupan: tuntas): sistem membangkitkan SELURUH
 * himpunan untuk n kecil dan melaporkan selisihnya -- padanan compiler
 * kombinatorika dalam bentuk paling telanjang (node C01, korpus riset).
 *
 * TIDAK PERNAH melempar exception. Melaporkan missing DAN duplicates
 * sekaligus (bukan cuma satu alasan tunggal) -- "melaporkan selisihnya",
 * bukan cuma benar/salah.
 */
export function checkKelengkapanTuntas(
  kategori: readonly Kategori[],
  klaim: readonly Kombinasi[],
  batasTuntas: number = DEFAULT_BATAS_TUNTAS,
): CheckResult | BatasTuntasTerlampaui {
  const semua = generateSemuaKombinasi(kategori, batasTuntas)
  if (isBatasTuntasTerlampaui(semua)) return semua

  const hitungKlaim = new Map<string, number>()
  for (const k of klaim) {
    const key = kombinasiKey(k)
    hitungKlaim.set(key, (hitungKlaim.get(key) ?? 0) + 1)
  }

  const missing = semua.filter((k) => !hitungKlaim.has(kombinasiKey(k)))

  const duplicates: Kombinasi[] = []
  let duplicateCount = 0
  for (const k of semua) {
    const c = hitungKlaim.get(kombinasiKey(k)) ?? 0
    if (c > 1) {
      duplicates.push(k)
      duplicateCount += c - 1
    }
  }

  const correct = missing.length === 0 && duplicateCount === 0
  const reason = correct ? undefined : missing.length > 0 ? 'incomplete' : 'has-duplicates'

  return {
    correct,
    ...(reason !== undefined ? { reason } : {}),
    ...(reason === 'incomplete'
      ? { detail: `Ada ${missing.length} dari ${semua.length} kombinasi sah yang belum ada di daftarmu.` }
      : reason === 'has-duplicates'
        ? { detail: `Ada ${duplicateCount} entri berlebih (kombinasi yang ditulis lebih dari sekali).` }
        : {}),
    totalExpected: semua.length,
    missingCount: missing.length,
    duplicateCount,
    missing,
    duplicates,
  }
}
