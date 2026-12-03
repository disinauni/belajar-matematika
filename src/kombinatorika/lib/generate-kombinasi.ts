import { hitungTotalPerkalian } from './aturan-perkalian.js'
import type { BatasTuntasTerlampaui, Kategori, Kombinasi } from './types.js'

/**
 * Instrumen DRAG (cakupan: tuntas) mensyaratkan batas_tuntas eksplisit --
 * lihat riset/research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md
 * §1.4: "tuntas hanya sah untuk domain berhingga kecil". 200 dipilih sebagai
 * default aman untuk skenario lesson (jauh di atas kebutuhan C01 yang cuma 6).
 */
export const DEFAULT_BATAS_TUNTAS = 200

/**
 * Membangkitkan SELURUH kombinasi, urutan leksikografis kanonik: kategori
 * pertama paling signifikan (berubah paling jarang), kategori terakhir
 * paling cepat berubah -- padanan penghitungan berbasis-campuran (mixed-radix).
 *
 * TIDAK PERNAH melempar exception untuk ruang yang terlalu besar -- mengembalikan
 * BatasTuntasTerlampaui, konsisten dengan pola EvalResult/ParseError di dua
 * prototipe sebelumnya (input-numerik-satuan, input-ekspresi).
 */
export function generateSemuaKombinasi(
  kategori: readonly Kategori[],
  batasTuntas: number = DEFAULT_BATAS_TUNTAS,
): readonly Kombinasi[] | BatasTuntasTerlampaui {
  const ukuran = hitungTotalPerkalian(kategori)
  if (ukuran > batasTuntas) {
    return { kind: 'batas-tuntas-terlampaui', ukuran, batas: batasTuntas }
  }

  const hasil: Kombinasi[] = []
  const current: number[] = new Array(kategori.length).fill(0)

  const rekursi = (depth: number): void => {
    if (depth === kategori.length) {
      hasil.push([...current])
      return
    }
    const n = kategori[depth]?.options.length ?? 0
    for (let i = 0; i < n; i++) {
      current[depth] = i
      rekursi(depth + 1)
    }
  }

  rekursi(0)
  return hasil
}
