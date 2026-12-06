/**
 * Tata letak kisi kartu panggung C10/C14/C16 (#86): di mana setiap
 * susunan berdiri, sebelum dan sesudah susunan yang "dianggap sama"
 * dikumpulkan.
 *
 * Lepas: kartu ke-i menempati kisi `kolom` lajur dalam urutan daftar
 * (urutan enumerasi), seperti daftar yang dibaca baris demi baris.
 *
 * Kumpul: setiap kelompok menjadi satu lajur; anggotanya berbaris ke
 * bawah. Kalau kelompoknya lebih banyak dari lajur, lajur membungkus ke
 * blok berikutnya, dan tinggi tiap blok mengikuti kelompok terpanjang di
 * blok itu. Karena setiap kartu hanya pindah petak, panggung bisa
 * menganimasikan perpindahannya: "24 susunan" berubah di depan mata jadi
 * "4 lajur berisi 6", yaitu pembagian yang dibaca sebagai menghitung blok.
 */
export interface PetakKartu {
  readonly kolom: number
  /** Blok (baris lajur) tempat kartu ini berada; selalu 0 saat lepas. */
  readonly blok: number
  /** Baris di dalam blok. */
  readonly baris: number
}

export interface TataKisi {
  readonly petak: ReadonlyMap<string, PetakKartu>
  /** Banyak baris kartu di setiap blok. */
  readonly tinggiBlok: readonly number[]
}

export function tataLepas(kunci: readonly string[], kolom: number): TataKisi {
  const petak = new Map<string, PetakKartu>()
  kunci.forEach((k, i) => petak.set(k, { kolom: i % kolom, blok: 0, baris: Math.floor(i / kolom) }))
  return { petak, tinggiBlok: [Math.ceil(kunci.length / kolom)] }
}

export function tataKumpul(kelompok: readonly (readonly string[])[], kolom: number): TataKisi {
  const petak = new Map<string, PetakKartu>()
  const tinggiBlok: number[] = []
  kelompok.forEach((anggota, g) => {
    const blok = Math.floor(g / kolom)
    tinggiBlok[blok] = Math.max(tinggiBlok[blok] ?? 0, anggota.length)
    anggota.forEach((k, j) => petak.set(k, { kolom: g % kolom, blok, baris: j }))
  })
  return { petak, tinggiBlok }
}
