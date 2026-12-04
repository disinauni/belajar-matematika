/**
 * Domain kom.C32 -- ruang pencarian sebuah algoritma. Masalah: menyusun
 * jadwal n kegiatan dengan aturan berpasangan "X sebelum Y" (pasangan
 * saling lepas: 0<1, 2<3, ...). Dua strategi, keduanya BENAR:
 *  - periksaSemua: membangkitkan setiap susunan lengkap (n!) lalu
 *    memeriksa aturannya;
 *  - pangkas: menyusun dari depan, dan begitu sebuah kegiatan dicoba
 *    ditempatkan sebelum pendahulunya, cabang itu ditinggalkan.
 * Satuan "diperiksa": susunan lengkap (periksaSemua) atau satu percobaan
 * menempatkan kegiatan (pangkas). Korpus: banyaknya kemungkinan BUKAN
 * banyaknya langkah algoritma yang baik.
 */
export const KEGIATAN = ['Belanja', 'Memasak', 'Mencuci baju', 'Menjemur', 'Menyapu', 'Mengepel', 'Menyiram', 'Memupuk', 'Membaca'] as const
/** Nama kegiatan versi Inggris, sejajar dengan KEGIATAN (pasangan aturan tetap: 0→1, 2→3, ...). */
export const KEGIATAN_EN = ['Shopping', 'Cooking', 'Washing clothes', 'Hanging them out', 'Sweeping', 'Mopping', 'Watering', 'Fertilising', 'Reading'] as const satisfies { readonly length: typeof KEGIATAN.length }

export function aturan(n: number): readonly (readonly [number, number])[] {
  const r: [number, number][] = []
  for (let i = 0; i + 1 < n; i += 2) r.push([i, i + 1])
  return r
}

export interface HasilStrategi {
  readonly diperiksa: number
  readonly sah: number
}

export function sahJadwal(urut: readonly number[], n: number): boolean {
  const pos = new Map(urut.map((t, i) => [t, i]))
  return aturan(n).every(([a, b]) => (pos.get(a) as number) < (pos.get(b) as number))
}

export function periksaSemua(n: number): HasilStrategi {
  let diperiksa = 0
  let sah = 0
  const a = Array.from({ length: n }, (_, i) => i)
  const c = new Array<number>(n).fill(0)
  const cek = () => {
    diperiksa++
    if (sahJadwal(a, n)) sah++
  }
  cek()
  // algoritma Heap, iteratif
  let i = 1
  while (i < n) {
    if ((c[i] as number) < i) {
      const j = i % 2 === 0 ? 0 : (c[i] as number)
      ;[a[j], a[i]] = [a[i] as number, a[j] as number]
      cek()
      c[i] = (c[i] as number) + 1
      i = 1
    } else {
      c[i] = 0
      i++
    }
  }
  return { diperiksa, sah }
}

export function pangkas(n: number): HasilStrategi {
  const pendahulu = new Map(aturan(n).map(([a, b]) => [b, a]))
  const dipakai = new Array<boolean>(n).fill(false)
  let diperiksa = 0
  let sah = 0
  const dfs = (panjang: number) => {
    if (panjang === n) {
      sah++
      return
    }
    for (let t = 0; t < n; t++) {
      if (dipakai[t]) continue
      diperiksa++
      const p = pendahulu.get(t)
      if (p !== undefined && !dipakai[p]) continue
      dipakai[t] = true
      dfs(panjang + 1)
      dipakai[t] = false
    }
  }
  dfs(0)
  return { diperiksa, sah }
}

export function faktorial(n: number): number {
  let h = 1
  for (let i = 2; i <= n; i++) h *= i
  return h
}
