/**
 * Domain kom.C40 -- C(n,2) sebagai SATU objek yang empat jalan temukan.
 * Setiap jalan dihitung dengan caranya sendiri, tidak satu pun memakai
 * rumus n(n-1)/2, supaya klaim "keempatnya selalu sama" diuji, bukan
 * diandaikan:
 *  - ruas: titik-titik segi-n beraturan, ruas dicacah dengan memeriksa
 *    setiap pasangan titik berbeda yang belum tercatat (geometri);
 *  - pasangan: daftar {i, j} dibangkitkan (peraga daftar);
 *  - pascal: baris n dibangun dengan aturan penjumlahan C20;
 *  - koefisien: (1 + x)ⁿ dikalikan suku demi suku (polinom).
 */
export interface Titik {
  readonly x: number
  readonly y: number
}

export const titikSegiN = (n: number, r = 1): readonly Titik[] =>
  Array.from({ length: n }, (_, i) => ({ x: r * Math.sin((2 * Math.PI * i) / n), y: -r * Math.cos((2 * Math.PI * i) / n) }))

export interface Ruas {
  readonly a: number
  readonly b: number
  readonly sisi: boolean
}

/** Ruas penghubung: dari setiap titik ke setiap titik lain, tanpa mencatat ruas yang sama dua kali. */
export function ruasSegiN(n: number): readonly Ruas[] {
  const titik = titikSegiN(n)
  const kunci = new Set<string>()
  const hasil: Ruas[] = []
  for (let a = 0; a < n; a++)
    for (let b = 0; b < n; b++) {
      if (a === b) continue
      const k = [titik[a], titik[b]].map((t) => `${t!.x.toFixed(9)},${t!.y.toFixed(9)}`).sort().join('|')
      if (kunci.has(k)) continue
      kunci.add(k)
      const d = Math.abs(a - b)
      hasil.push({ a: Math.min(a, b), b: Math.max(a, b), sisi: n >= 3 && (d === 1 || d === n - 1) })
    }
  return hasil
}

export const daftarPasangan = (n: number): readonly (readonly [number, number])[] =>
  Array.from({ length: n }, (_, i) => Array.from({ length: n - i - 1 }, (_, j) => [i + 1, i + j + 2] as const)).flat()

export function barisPascal(n: number): readonly number[] {
  let baris = [1]
  for (let i = 0; i < n; i++) baris = [...baris, 0].map((v, k) => v + (k > 0 ? baris[k - 1]! : 0))
  return baris
}

/** Koefisien (1 + x)ⁿ, indeks = pangkat x, lewat perkalian polinom berulang. */
export function koefisienSatuTambahX(n: number): readonly number[] {
  let p = [1]
  for (let i = 0; i < n; i++) {
    const q = new Array<number>(p.length + 1).fill(0)
    p.forEach((c, k) => {
      q[k]! += c
      q[k + 1]! += c
    })
    p = q
  }
  return p
}

export interface EmpatNilai {
  readonly ruas: number
  readonly pasangan: number
  readonly pascal: number
  readonly koefisien: number
}

export const empatNilai = (n: number): EmpatNilai => ({
  ruas: ruasSegiN(n).length,
  pasangan: daftarPasangan(n).length,
  pascal: barisPascal(n)[2] ?? 0,
  koefisien: koefisienSatuTambahX(n)[2] ?? 0,
})

/** geo.G07: diagonal = ruas yang bukan sisi. Segi-n baru bermakna untuk n ≥ 3. */
export const diagonalSegiN = (n: number) => ruasSegiN(n).filter((r) => !r.sisi).length

/** DRAG tuntas. */
export type IdKlaimEmpat = 'empat-sama' | 'diagonal-c-n-2' | 'setengah-kuadrat'
export const BATAS_EMPAT = 20
export interface HasilKlaimEmpat {
  readonly lolos: boolean
  readonly diuji: number
  readonly gagal?: { readonly n: number; readonly rincian: string }
}

export function ujiKlaimEmpat(k: IdKlaimEmpat, batas = BATAS_EMPAT, lang: 'id' | 'en' = 'id'): HasilKlaimEmpat {
  const awal = k === 'diagonal-c-n-2' ? 3 : 0
  for (let n = awal; n <= batas; n++) {
    const e = empatNilai(n)
    if (k === 'empat-sama') {
      if (!(e.ruas === e.pasangan && e.pasangan === e.pascal && e.pascal === e.koefisien))
        return { lolos: false, diuji: n - awal + 1, gagal: { n, rincian: `${e.ruas}, ${e.pasangan}, ${e.pascal}, ${e.koefisien}` } }
    } else if (k === 'diagonal-c-n-2') {
      const d = diagonalSegiN(n)
      if (d !== e.pasangan) return { lolos: false, diuji: n - awal + 1, gagal: { n, rincian: `diagonal ${d}, C(${n}, 2) = ${e.pasangan}` } }
    } else if (n * n !== 2 * e.pasangan) {
      return { lolos: false, diuji: n - awal + 1, gagal: { n, rincian: `${lang === 'id' ? 'pasangan' : 'pairs'} ${e.pasangan}, n²/2 = ${((n * n) / 2).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}` } }
    }
  }
  return { lolos: true, diuji: batas - awal + 1 }
}
