import { urutkanDanDedupeKombinasi, labelKombinasi } from './kombinasi.js'
import type { Kategori, Kombinasi } from './types.js'

/**
 * Struktur pohon untuk node kom.C02 -- "diagram pohon sebagai catatan
 * PROSES pemilihan", bukan gambar hasil. Dibangun ulang tiap kali daftar
 * siswa berubah, dari kosong: hanya cabang yang sudah benar-benar dipilih
 * siswa yang muncul (tidak ada pra-gambar semua kemungkinan lalu diisi) --
 * ini menyerang miskonsepsi #1 ("pohon dikira gambar hasil") secara
 * struktural, bukan cuma lewat narasi teks.
 *
 * Entri yang berbagi prefix TERGABUNG jadi satu cabang, bukan garis
 * terpisah per kombinasi -- pohon sungguhan, bukan daftar path yang
 * dirender berjajar.
 */

export interface PohonDaun {
  readonly kind: 'daun'
  readonly kombinasi: Kombinasi
  readonly label: string
  /**
   * Kom.C07 saja -- daun yang ADA (bukan dihapus) tapi terlarang oleh suatu
   * batasan (mis. "Ani tidak boleh di Kanan", dan Kanan kebetulan level
   * terakhir sehingga simpul terlarangnya daun, bukan cabang). Opsional &
   * sengaja tidak pernah diisi oleh bangunPohon()/percabangan.ts/
   * pengambilan.ts -- byte-identik untuk C02/C03/C05/C06, lihat PohonStatis.tsx.
   */
  readonly terlarang?: boolean
}

export interface PohonCabang {
  readonly kind: 'cabang'
  readonly level: number
  readonly labelKategori: string
  readonly labelOpsi: string
  readonly anak: readonly PohonNode[]
  /**
   * Dihitung tapi SENGAJA tidak ditampilkan di UI C02 (lihat PohonDiskret.tsx)
   * -- menampilkannya jadi jalan pintas yang melemahkan tujuan miskonsepsi #2
   * (siswa harus menghitung sendiri banyaknya daun). Tersedia di data supaya
   * C03 ("jumlah cabang per level sebagai angka") tidak perlu traversal ulang.
   */
  readonly jumlahDaun: number
  /** Kom.C07 saja -- lihat PohonDaun.terlarang, penjelasan sama persis. */
  readonly terlarang?: boolean
}

export type PohonNode = PohonCabang | PohonDaun

export interface PohonAkar {
  readonly kind: 'akar'
  readonly anak: readonly PohonNode[]
  readonly jumlahDaun: number
}

export function bangunPohon(kategori: readonly Kategori[], daftarSiswa: readonly Kombinasi[]): PohonAkar {
  const terurut = urutkanDanDedupeKombinasi(daftarSiswa)
  const anak = bangunLevel(kategori, terurut, 0)
  return { kind: 'akar', anak, jumlahDaun: terurut.length }
}

function bangunLevel(kategori: readonly Kategori[], entri: readonly Kombinasi[], level: number): readonly PohonNode[] {
  const kat = kategori[level]
  if (kat === undefined || level === kategori.length - 1) {
    // Level terakhir (atau kategori habis): tiap entri jadi daun langsung.
    return entri.map((k) => ({ kind: 'daun', kombinasi: k, label: labelKombinasi(kategori, k) }))
  }

  const grupPerOpsi = new Map<number, Kombinasi[]>()
  for (const k of entri) {
    const idx = k[level]
    if (idx === undefined) continue
    const grup = grupPerOpsi.get(idx)
    if (grup) grup.push(k)
    else grupPerOpsi.set(idx, [k])
  }

  const anak: PohonNode[] = []
  kat.options.forEach((labelOpsi, idx) => {
    const grup = grupPerOpsi.get(idx)
    if (!grup || grup.length === 0) return // hanya cabang yang sudah dipilih siswa yang tumbuh
    const anakLevel = bangunLevel(kategori, grup, level + 1)
    const jumlahDaun = hitungDaun(anakLevel)
    anak.push({ kind: 'cabang', level, labelKategori: kat.label, labelOpsi, anak: anakLevel, jumlahDaun })
  })

  return anak
}

function hitungDaun(anak: readonly PohonNode[]): number {
  return anak.reduce((acc, n) => acc + (n.kind === 'daun' ? 1 : n.jumlahDaun), 0)
}
