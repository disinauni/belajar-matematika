import { mulberry32 } from './rng.js'
import { kombinasiKey, labelKombinasi, urutkanDanDedupeKombinasi } from './kombinasi.js'
import type { Kategori, Kombinasi } from './types.js'

/**
 * Instrumen COCOK: daun (label singkat "Daun A", "Daun B", ...) dipasangkan
 * dengan deskripsi lengkapnya ("Merah + Hitam") -- "murah, sangat diagnostik"
 * per korpus riset kom.C02, menyasar miskonsepsi #1 (pohon = gambar proses,
 * bukan hasil) dan #2 (daun, bukan cabang, yang berkorespondensi 1:1 dengan
 * hasil).
 */

const HURUF = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export interface KartuKiri {
  readonly id: string
  readonly daunText: string
}

export interface KartuKanan {
  readonly id: string
  readonly deskripsi: string
}

export interface SoalCocok {
  readonly kiri: readonly KartuKiri[]
  readonly kanan: readonly KartuKanan[]
}

function acak<T>(arr: readonly T[], rand: () => number): T[] {
  const hasil = [...arr]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as T
    hasil[i] = hasil[j] as T
    hasil[j] = tmp
  }
  return hasil
}

/**
 * Dibangun dari daftar siswa yang sudah lengkap (dipanggil pemanggil HANYA
 * setelah checkKelengkapanTuntas correct:true). Kolom kiri dan kanan diacak
 * INDEPENDEN satu sama lain, deterministik lewat seed, supaya urutan awal
 * tidak mengkhianati pasangan yang benar.
 */
/** `kataDaun`: label kartu kiri ("Daun A" / "Leaf A"); default Indonesia. */
export function buatSoalCocok(kategori: readonly Kategori[], daftarSiswa: readonly Kombinasi[], seed: number, kataDaun = 'Daun'): SoalCocok {
  const terurut = urutkanDanDedupeKombinasi(daftarSiswa)
  const dasar = terurut.map((k, i) => ({
    id: kombinasiKey(k),
    daunText: `${kataDaun} ${HURUF[i % HURUF.length]}${i >= HURUF.length ? Math.floor(i / HURUF.length) + 1 : ''}`,
    deskripsi: labelKombinasi(kategori, k),
  }))

  const randKiri = mulberry32(seed)
  const randKanan = mulberry32(seed + 1)

  const kiri = acak(dasar, randKiri).map(({ id, daunText }) => ({ id, daunText }))
  const kanan = acak(dasar, randKanan).map(({ id, deskripsi }) => ({ id, deskripsi }))

  return { kiri, kanan }
}

export function semuaPasanganCocok(soal: SoalCocok, terkunci: ReadonlySet<string>): boolean {
  return soal.kiri.length > 0 && terkunci.size === soal.kiri.length
}
