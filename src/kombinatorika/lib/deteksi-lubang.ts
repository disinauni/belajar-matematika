import { generateSemuaKombinasi, DEFAULT_BATAS_TUNTAS } from './generate-kombinasi.js'
import { kombinasiKey } from './kombinasi.js'
import { isBatasTuntasTerlampaui } from './types.js'
import type { BatasTuntasTerlampaui, Kategori, Kombinasi, LubangInfo } from './types.js'

/**
 * Feedback progresif SEBELUM tombol "periksa kelengkapan" ditekan -- padanan
 * "sistem menyorot lubang" di spesifikasi visual node C01. Karena
 * generateSemuaKombinasi menghasilkan urutan kanonik yang sama dengan
 * urutkanDanDedupeKombinasi, posisi tiap entri klaim di ruang lengkap bisa
 * dicari lewat peta kombinasiKey->indeks; selisih indeks antar dua entri
 * klaim bersebelahan yang > 1 berarti ada kombinasi sah di antaranya yang
 * belum ditulis. Isi kombinasi yang hilang TIDAK diungkap -- hanya posisi
 * (di antara entri ke-berapa) dan jumlahnya, supaya siswa tetap harus
 * bernalar sendiri (lihat README, keputusan pedagogis).
 *
 * `klaimTerurut` WAJIB sudah lewat urutkanDanDedupeKombinasi.
 */
export function deteksiLubang(
  kategori: readonly Kategori[],
  klaimTerurut: readonly Kombinasi[],
  batasTuntas: number = DEFAULT_BATAS_TUNTAS,
): readonly LubangInfo[] | BatasTuntasTerlampaui {
  const semua = generateSemuaKombinasi(kategori, batasTuntas)
  if (isBatasTuntasTerlampaui(semua)) return semua

  const posisi = new Map<string, number>()
  semua.forEach((k, i) => posisi.set(kombinasiKey(k), i))

  const lubang: LubangInfo[] = []

  if (klaimTerurut.length > 0) {
    const pertama = klaimTerurut[0]
    const posPertama = pertama !== undefined ? (posisi.get(kombinasiKey(pertama)) ?? 0) : 0
    if (posPertama > 0) {
      lubang.push({ setelahIndeks: -1, jumlahHilangDiRentangIni: posPertama })
    }
  }

  for (let i = 0; i < klaimTerurut.length - 1; i++) {
    const a = klaimTerurut[i]
    const b = klaimTerurut[i + 1]
    if (a === undefined || b === undefined) continue
    const posA = posisi.get(kombinasiKey(a))
    const posB = posisi.get(kombinasiKey(b))
    if (posA === undefined || posB === undefined) continue
    if (posB - posA > 1) {
      lubang.push({ setelahIndeks: i, jumlahHilangDiRentangIni: posB - posA - 1 })
    }
  }

  if (klaimTerurut.length > 0) {
    const terakhir = klaimTerurut[klaimTerurut.length - 1]
    const posTerakhir =
      terakhir !== undefined ? (posisi.get(kombinasiKey(terakhir)) ?? semua.length - 1) : semua.length - 1
    const sisa = semua.length - 1 - posTerakhir
    if (sisa > 0) {
      lubang.push({ setelahIndeks: klaimTerurut.length - 1, jumlahHilangDiRentangIni: sisa })
    }
  }

  return lubang
}
