import type { PohonAkar, PohonCabang, PohonDaun } from './pohon.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C05: pohon di sini BUKAN diturunkan dari daftar kombinasi
 * (bangunPohon di pohon.ts) -- bangunPohon hard-wired ke cross-product
 * Kategori[]xKombinasi[] SERAGAM, tak bisa mengekspresikan percabangan
 * kasus tak-seragam (tiap kasus punya jumlah sub-opsi sendiri). Di sini
 * pohon dikonstruksi LANGSUNG dari data terkarang -- reuse TIPE PohonNode
 * saja, bukan fungsi bangunPohon.
 */
export interface SituasiPercabangan {
  readonly teks: string
  readonly labelKasus: readonly [string, string]
  readonly opsiPerKasus: readonly [readonly string[], readonly string[]]
  readonly benar: 'berkasus' | 'berurutan'
}

/** Placeholder tak bermakna -- warisan tipe dari domain C02, tak pernah dibaca PohonStatis. */
const KOMBINASI_KOSONG: Kombinasi = []

/**
 * Tafsiran BENAR: pilih-kasus adalah percabangan KASUS (mutually exclusive),
 * tiap kasus punya daftar sub-opsi SENDIRI (boleh beda panjang). Path di
 * sini koheren (satu kasus, lalu satu sub-opsinya) -- label daun cukup
 * gaya biasa "Paket A: Nasi goreng", tak butuh penanganan khusus.
 */
export function bangunPohonBerkasus(situasi: SituasiPercabangan): PohonAkar {
  const [labelA, labelB] = situasi.labelKasus
  const [opsiA, opsiB] = situasi.opsiPerKasus

  const buatCabang = (labelOpsi: string, opsi: readonly string[]): PohonCabang => {
    const anakDaun: PohonDaun[] = opsi.map((nama) => ({
      kind: 'daun',
      kombinasi: KOMBINASI_KOSONG,
      label: `${labelOpsi}: ${nama}`,
    }))
    return {
      kind: 'cabang',
      level: 0,
      labelKategori: 'Paket',
      labelOpsi,
      anak: anakDaun,
      jumlahDaun: anakDaun.length,
    }
  }

  const anak = [buatCabang(labelA, opsiA), buatCabang(labelB, opsiB)]
  return { kind: 'akar', anak, jumlahDaun: anak.reduce((acc, c) => acc + c.jumlahDaun, 0) }
}

/**
 * Tafsiran SALAH (godaan): cross-product biner -- seakan memilih SATU item
 * dari SETIAP daftar sub-opsi secara independen, mengabaikan bahwa
 * keduanya adalah kasus yang saling eksklusif. Cuma didukung untuk PERSIS
 * 2 kasus -- meniru satu salah-baca paling umum untuk skenario 2-kasus
 * lesson ini, bukan generalisasi n-kasus.
 *
 * Label daun WAJIB memuat identitas KEDUA kasus (mis. "Paket A: Nasi
 * goreng + Paket B: Teh"), BUKAN cuma nama item terakhir seperti konvensi
 * labelKombinasi biasa -- kalau cuma nama item, siswa yang membaca daun
 * satu per satu tidak akan melihat inkoherensinya (satu pesanan tidak
 * mungkin sekaligus "dari Paket A" DAN "dari Paket B"). Deviasi ini
 * SENGAJA -- jangan "dirapikan" balik ke label biasa.
 */
export function bangunPohonBerurutan(situasi: SituasiPercabangan): PohonAkar {
  const [labelA, labelB] = situasi.labelKasus
  const [opsiA, opsiB] = situasi.opsiPerKasus

  const anak: PohonCabang[] = opsiA.map((namaA) => {
    const anakDaun: PohonDaun[] = opsiB.map((namaB) => ({
      kind: 'daun',
      kombinasi: KOMBINASI_KOSONG,
      label: `${labelA}: ${namaA} + ${labelB}: ${namaB}`,
    }))
    return {
      kind: 'cabang',
      level: 0,
      labelKategori: labelA,
      labelOpsi: namaA,
      anak: anakDaun,
      jumlahDaun: anakDaun.length,
    }
  })
  return { kind: 'akar', anak, jumlahDaun: anak.reduce((acc, c) => acc + c.jumlahDaun, 0) }
}

/** Trivial (pilihan === situasi.benar) tapi tetap fungsi tersendiri & teruji, konsisten disiplin repo ini. */
export function periksaStrukPercabangan(pilihan: 'berkasus' | 'berurutan', situasi: SituasiPercabangan): boolean {
  return pilihan === situasi.benar
}
