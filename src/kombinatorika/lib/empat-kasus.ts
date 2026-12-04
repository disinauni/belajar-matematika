import { hitungKombinasi } from './kelas-susunan.js'

/**
 * Domain kom.C26 -- empat kasus menaruh k objek ke n kotak. Semua cacah
 * di sini DIHITUNG dari daftar penempatan yang dikelompokkan (korpus:
 * "empat rumus muncul sebagai AKIBAT, bukan sebagai daftar"); rumus
 * hanya ditulis di samping sebagai ringkasan dan diuji sama dengan
 * hasil pengelompokan (test).
 *
 * Penempatan = fungsi objek -> kotak (array indeks kotak per objek).
 * Objek identik  : yang tersisa hanya cacah per kotak.
 * Kotak identik  : yang tersisa hanya "objek mana bersama objek mana"
 *                  (partisi himpunan objek).
 * Keduanya       : yang tersisa hanya ukuran-ukuran kelompok (partisi
 *                  bilangan k) -- satu-satunya kasus tanpa rumus tertutup.
 *
 * Catatan kejujuran: kasus objek-beda-kotak-identik juga tidak punya rumus
 * satu baris di tingkat sekolah (bilangan Stirling jenis kedua, dicacah
 * lewat rekursi); korpus menyebut kasus keempat sebagai satu-satunya yang
 * tak berumus -- di sini kasus ketiga ditulis "bilangan Stirling" dan
 * ditegaskan BUKAN n^k / n!.
 */
export type Penempatan = readonly number[]

export function semuaPenempatan(k: number, n: number): readonly Penempatan[] {
  const hasil: Penempatan[] = []
  const total = n ** k
  for (let m = 0; m < total; m++) {
    const p: number[] = []
    let x = m
    for (let i = 0; i < k; i++) {
      p.unshift(x % n)
      x = Math.floor(x / n)
    }
    hasil.push(p)
  }
  return hasil
}

const KOTAK = 'xyzwuv'

export function cacahPerKotak(p: Penempatan, n: number): readonly number[] {
  const c = new Array<number>(n).fill(0)
  for (const b of p) c[b] = (c[b] ?? 0) + 1
  return c
}

/** Label kanonik kelompok sebuah penempatan di bawah kesetaraan pilihan. */
export function kunciKelompok(p: Penempatan, n: number, objekIdentik: boolean, kotakIdentik: boolean): string {
  if (!objekIdentik && !kotakIdentik) return p.map((b) => KOTAK[b]).join('')
  if (objekIdentik && !kotakIdentik) return `(${cacahPerKotak(p, n).join(',')})`
  if (!objekIdentik && kotakIdentik) {
    const blok = new Map<number, number[]>()
    p.forEach((b, i) => blok.set(b, [...(blok.get(b) ?? []), i + 1]))
    return [...blok.values()].map((b) => `{${b.join('')}}`).sort().join('')
  }
  return cacahPerKotak(p, n)
    .filter((v) => v > 0)
    .sort((a, b) => b - a)
    .join('+')
}

export const terpakaiSemua = (p: Penempatan, n: number) => cacahPerKotak(p, n).every((v) => v > 0)

export interface Kelompok {
  readonly kunci: string
  readonly ukuran: number
}

export function kelompokkan(k: number, n: number, objekIdentik: boolean, kotakIdentik: boolean, bolehKosong: boolean): readonly Kelompok[] {
  const m = new Map<string, number>()
  for (const p of semuaPenempatan(k, n)) {
    if (!bolehKosong && !terpakaiSemua(p, n)) continue
    const key = kunciKelompok(p, n, objekIdentik, kotakIdentik)
    m.set(key, (m.get(key) ?? 0) + 1)
  }
  return [...m.entries()].map(([kunci, ukuran]) => ({ kunci, ukuran }))
}

/** Bilangan Stirling jenis kedua S(k, j) lewat rekursi. */
export function stirling2(k: number, j: number): number {
  if (k === 0 && j === 0) return 1
  if (k === 0 || j === 0) return 0
  return j * stirling2(k - 1, j) + stirling2(k - 1, j - 1)
}

/** Partisi bilangan k menjadi paling banyak / tepat j bagian. */
export function partisi(k: number, j: number, tepat: boolean): number {
  const p = (m: number, maks: number, sisaBagian: number): number => {
    if (m === 0) return tepat ? (sisaBagian === 0 ? 1 : 0) : 1
    if (sisaBagian === 0) return 0
    let s = 0
    for (let a = Math.min(m, maks); a >= 1; a--) s += p(m - a, a, sisaBagian - 1)
    return s
  }
  return p(k, k, j)
}

export interface RumusKasus {
  readonly rumus: string
  readonly nilai: number
}

/** Ringkasan per sel matriks -- dibandingkan dengan pengelompokan di test. */
export function rumusKasus(k: number, n: number, objekIdentik: boolean, kotakIdentik: boolean, bolehKosong: boolean, lang: 'id' | 'en' = 'id'): RumusKasus {
  const en = lang === 'en'
  if (!objekIdentik && !kotakIdentik)
    return bolehKosong
      ? { rumus: `n^k = ${n}^${k}`, nilai: n ** k }
      : { rumus: en ? 'inclusion–exclusion (C23)' : 'inklusi–eksklusi (C23)', nilai: Array.from({ length: n + 1 }, (_, i) => (-1) ** i * hitungKombinasi(n, i) * (n - i) ** k).reduce((a, b) => a + b, 0) }
  if (objekIdentik && !kotakIdentik)
    return bolehKosong
      ? { rumus: `C(n+k−1, k) = C(${n + k - 1}, ${k})`, nilai: hitungKombinasi(n + k - 1, k) }
      : { rumus: `C(k−1, n−1) = C(${k - 1}, ${n - 1})`, nilai: hitungKombinasi(k - 1, n - 1) }
  if (!objekIdentik && kotakIdentik)
    return bolehKosong
      ? { rumus: en ? 'Stirling numbers S(k,1)+…+S(k,n)' : 'bilangan Stirling S(k,1)+…+S(k,n)', nilai: Array.from({ length: n }, (_, j) => stirling2(k, j + 1)).reduce((a, b) => a + b, 0) }
      : { rumus: en ? 'Stirling number S(k, n)' : 'bilangan Stirling S(k, n)', nilai: stirling2(k, n) }
  return { rumus: en ? 'no closed formula — counted' : 'tidak ada rumus tertutup — dicacah', nilai: partisi(k, n, !bolehKosong) }
}

/**
 * STRUK kom.C26 -- korpus: "menjawab dua pertanyaan identitas sebelum
 * memilih rumus (MENILAI URUTAN BERPIKIRNYA, bukan hasilnya)". Komponen
 * mencatat setiap keputusan; status dinilai dari catatan itu.
 */
export type Langkah = 'objek' | 'kotak' | 'kosong' | 'rumus'
export interface Keputusan {
  readonly langkah: Langkah
  readonly nilai: string
}
export type KunciStruk = Readonly<Record<Langkah, string>>
export type StatusUrutanBerpikir = 'benar' | 'rumus-duluan' | 'identitas-salah' | 'rumus-salah' | 'belum-lengkap'

export function periksaUrutanBerpikir(log: readonly Keputusan[], kunci: KunciStruk): StatusUrutanBerpikir {
  const pertama = (l: Langkah) => log.findIndex((d) => d.langkah === l)
  const akhir = (l: Langkah) => [...log].reverse().find((d) => d.langkah === l)?.nilai
  const iR = pertama('rumus')
  if (iR >= 0 && (pertama('objek') < 0 || pertama('kotak') < 0 || pertama('objek') > iR || pertama('kotak') > iR)) return 'rumus-duluan'
  if ((['objek', 'kotak', 'kosong', 'rumus'] as const).some((l) => akhir(l) === undefined)) return 'belum-lengkap'
  if (akhir('objek') !== kunci.objek || akhir('kotak') !== kunci.kotak || akhir('kosong') !== kunci.kosong) return 'identitas-salah'
  return akhir('rumus') === kunci.rumus ? 'benar' : 'rumus-salah'
}
