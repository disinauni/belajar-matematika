import { hitungKombinasi } from './kelas-susunan.js'

/**
 * Domain kom.C30 -- jalur monoton pada grid dari (0,0) ke (m,n), langkah
 * K (kanan, x+1) atau A (atas, y+1). Inti node (korpus): jalur <-> kata
 * dengan m huruf K dan n huruf A (C16) <-> memilih m posisi dari m+n
 * (C14) <-> entri segitiga Pascal (C20). Jalur di sini direpresentasikan
 * sebagai DERET TITIK (geometri), dan kata diturunkan darinya -- supaya
 * pemasangan jalur<->kata adalah sesuatu yang diperiksa, bukan diandaikan.
 */
export type Titik = readonly [number, number]
export type JalurTitik = readonly Titik[]

export function semuaJalurGrid(m: number, n: number): readonly JalurTitik[] {
  const hasil: JalurTitik[] = []
  const jalan = (x: number, y: number, acc: Titik[]) => {
    if (x === m && y === n) {
      hasil.push(acc)
      return
    }
    if (x < m) jalan(x + 1, y, [...acc, [x + 1, y]])
    if (y < n) jalan(x, y + 1, [...acc, [x, y + 1]])
  }
  jalan(0, 0, [[0, 0]])
  return hasil
}

export function kataDariJalur(j: JalurTitik): string {
  let s = ''
  for (let i = 1; i < j.length; i++) s += (j[i] as Titik)[0] > (j[i - 1] as Titik)[0] ? 'K' : 'A'
  return s
}

export function jalurDariKata(kata: string): JalurTitik {
  const t: Titik[] = [[0, 0]]
  for (const h of kata) {
    const [x, y] = t[t.length - 1] as Titik
    t.push(h === 'K' ? [x + 1, y] : [x, y + 1])
  }
  return t
}

/** Titik berikutnya sah bila tepat satu langkah ke kanan atau ke atas, di dalam grid. */
export function langkahSah(dari: Titik, ke: Titik, m: number, n: number): boolean {
  const dx = ke[0] - dari[0]
  const dy = ke[1] - dari[1]
  return ((dx === 1 && dy === 0) || (dx === 0 && dy === 1)) && ke[0] <= m && ke[1] <= n
}

export const cacahKeTitik = (x: number, y: number) => hitungKombinasi(x + y, x)

/**
 * DRAG (cakupan: tuntas) -- tiga calon pasangan untuk himpunan jalur,
 * diuji untuk setiap grid 1..batas x 1..batas. Dua sengaja lolos ('kata'
 * dan 'posisi' -- dua wajah dari satu benda, C16 dan C14); 'bebas'
 * (kata K/A sepanjang m+n tanpa batas banyak huruf) gagal: tidak surjektif.
 */
export type OpsiPasangan = 'kata' | 'posisi' | 'bebas'
export const BATAS_GRID = 4

function sasaran(o: OpsiPasangan, m: number, n: number): readonly string[] {
  const L = m + n
  const hasil: string[] = []
  for (let b = 0; b < 1 << L; b++) {
    const kata = Array.from({ length: L }, (_, i) => (b & (1 << i) ? 'K' : 'A')).join('')
    const k = [...kata].filter((c) => c === 'K').length
    if (o === 'bebas' || k === m) hasil.push(o === 'posisi' ? posisiK(kata) : kata)
  }
  return hasil
}
const posisiK = (kata: string) => `{${[...kata].flatMap((c, i) => (c === 'K' ? [i + 1] : [])).join(',')}}`
const peta = (o: OpsiPasangan, j: JalurTitik) => (o === 'posisi' ? posisiK(kataDariJalur(j)) : kataDariJalur(j))

export interface HasilUjiGrid {
  readonly lolos: boolean
  readonly grid: number
  readonly contoh?: { readonly m: number; readonly n: number; readonly jalur: number; readonly sasaran: number; readonly yatim: string }
}

export function ujiPasanganGrid(o: OpsiPasangan, batas: number = BATAS_GRID): HasilUjiGrid {
  let grid = 0
  for (let m = 1; m <= batas; m++)
    for (let n = 1; n <= batas; n++) {
      grid++
      const J = semuaJalurGrid(m, n)
      const S = sasaran(o, m, n)
      const kena = new Set(J.map((j) => peta(o, j)))
      const yatim = S.find((s) => !kena.has(s))
      if (kena.size !== J.length || yatim !== undefined || S.length !== J.length)
        return { lolos: false, grid, contoh: { m, n, jalur: J.length, sasaran: S.length, yatim: yatim ?? '' } }
    }
  return { lolos: true, grid }
}

/**
 * Huruf yang ditampilkan. Data dan logika memakai K (kanan) / A (atas);
 * versi Inggris menampilkannya sebagai R (right) / U (up). Hanya untuk
 * tampilan -- atribut data-* dan perbandingan tetap memakai K/A.
 */
export const tampilKata = (kata: string, lang: 'id' | 'en' = 'id') => (lang === 'en' ? kata.replace(/K/g, 'R').replace(/A/g, 'U') : kata)
