import type { Kategori } from './types.js'

/**
 * Total hasil kalau setiap kategori dipilih bebas dari kategori lain --
 * bilangan yang sama persis dengan panjang generateSemuaKombinasi(kategori),
 * tapi diberi nama sendiri di sini karena itulah konsep inti kom.C03: siswa
 * menemukan bilangan ini sebagai jalan pintas, bukan cuma efek samping
 * pembangkitan daftar. Product kosong (kategori=[]) = 1, konsisten dengan
 * generateSemuaKombinasi([]) yang menghasilkan tepat satu kombinasi kosong.
 */
export function hitungTotalPerkalian(kategori: readonly Kategori[]): number {
  return kategori.reduce((acc, k) => acc * k.options.length, 1)
}
