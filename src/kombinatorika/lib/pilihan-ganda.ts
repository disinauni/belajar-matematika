/**
 * Instrumen PG ("Pilihan Ganda berdistraktor-miskonsepsi") -- pertama kali
 * dibangun di repo ini (C01-C03 tidak memakainya). Tiap opsi salah
 * direkayasa jadi OUTPUT PERSIS dari satu miskonsepsi bernama (mis.
 * "jumlahkan saja" 12+9=21), bukan angka salah acak. Dipisah dari
 * himpunan.ts dengan sengaja: PG generik untuk soal APAPUN nanti, tidak
 * terikat domain himpunan sama sekali.
 */
export interface OpsiPG {
  readonly id: string
  readonly teks: string
  readonly benar: boolean
}

/** id tak dikenal -> false (bukan exception), konsisten disiplin repo ini. */
export function periksaPilihanPG(opsi: readonly OpsiPG[], idDipilih: string): boolean {
  return opsi.some((o) => o.id === idDipilih && o.benar)
}
