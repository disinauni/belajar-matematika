/**
 * Domain kom.C31 -- ledakan kombinatorial. Fungsi pertumbuhan n, n², 2ⁿ,
 * n!, dan penerjemah waktu "kalau satu susunan butuh 1 mikrodetik".
 * Semua besaran dikerjakan lewat log10 supaya n! besar tidak meluap.
 *
 * EST (instrumen baru, dipakai ulang C32/C37) -- korpus: "orde besaran"
 * dengan toleransi orde: siswa menebak pangkat 10, diterima bila selisih
 * dengan orde sebenarnya <= toleransi.
 */
export type IdFungsi = 'n' | 'n2' | '2n' | 'nf'
export const FUNGSI: readonly IdFungsi[] = ['n', 'n2', '2n', 'nf']

export function log10Fungsi(f: IdFungsi, n: number): number {
  if (f === 'n') return Math.log10(n)
  if (f === 'n2') return 2 * Math.log10(n)
  if (f === '2n') return n * Math.log10(2)
  let s = 0
  for (let i = 2; i <= n; i++) s += Math.log10(i)
  return s
}

export const nilaiFungsi = (f: IdFungsi, n: number) => 10 ** log10Fungsi(f, n)

export const DETIK_TAHUN = 365.25 * 24 * 3600
export const UMUR_ALAM_SEMESTA_TAHUN = 1.38e10

type Lang = 'id' | 'en'
const LOKAL: Record<Lang, string> = { id: 'id-ID', en: 'en-US' }
const SATUAN: Record<Lang, readonly string[]> = {
  id: ['mikrodetik', 'milidetik', 'detik', 'menit', 'jam', 'hari', 'tahun', 'ribu tahun', 'juta tahun', '× umur alam semesta'],
  en: ['microseconds', 'milliseconds', 'seconds', 'minutes', 'hours', 'days', 'years', 'thousand years', 'million years', '× the age of the universe'],
}

/** Tulis waktu (detik) dalam satuan manusiawi, bahasa Indonesia atau Inggris. */
export function formatWaktu(detik: number, lang: Lang = 'id'): string {
  const f = (x: number) => (x >= 100 ? Math.round(x).toLocaleString(LOKAL[lang]) : x.toLocaleString(LOKAL[lang], { maximumFractionDigits: 1 }))
  const [mikro, mili, dtk, mnt, jam, hari, thn, ribu, juta, semesta] = SATUAN[lang]
  if (detik < 1e-3) return `${f(detik * 1e6)} ${mikro}`
  if (detik < 1) return `${f(detik * 1e3)} ${mili}`
  if (detik < 60) return `${f(detik)} ${dtk}`
  if (detik < 3600) return `${f(detik / 60)} ${mnt}`
  if (detik < 86400) return `${f(detik / 3600)} ${jam}`
  if (detik < DETIK_TAHUN) return `${f(detik / 86400)} ${hari}`
  const tahun = detik / DETIK_TAHUN
  if (tahun < 1e6) return tahun >= 1000 ? `${f(tahun / 1000)} ${ribu}` : `${f(tahun)} ${thn}`
  if (tahun < UMUR_ALAM_SEMESTA_TAHUN) return `${f(tahun / 1e6)} ${juta}`
  return `${f(tahun / UMUR_ALAM_SEMESTA_TAHUN)} ${semesta}`
}

/** Waktu untuk f(n) susunan @ 1 mikrodetik per susunan. */
export const waktuMikrodetik = (f: IdFungsi, n: number, lang: Lang = 'id') => formatWaktu(nilaiFungsi(f, n) * 1e-6, lang)

export const ordeDari = (log10x: number) => Math.floor(log10x + 1e-12)

export type StatusEstimasi = 'tepat' | 'terlalu-kecil' | 'terlalu-besar'
export function periksaEstimasi(tebakPangkat: number, log10Sebenarnya: number, toleransi = 1): { status: StatusEstimasi; selisih: number } {
  const selisih = tebakPangkat - ordeDari(log10Sebenarnya)
  return { status: Math.abs(selisih) <= toleransi ? 'tepat' : selisih < 0 ? 'terlalu-kecil' : 'terlalu-besar', selisih }
}

/** Notasi ilmiah ringkas "a,bc × 10^k". */
export function notasiIlmiah(log10x: number, lang: Lang = 'id'): string {
  const k = ordeDari(log10x)
  const a = 10 ** (log10x - k)
  return `${a.toLocaleString(LOKAL[lang], { maximumFractionDigits: 2 })} × 10^${k}`
}

/** "a × 10^18" -> "a × 10¹⁸" untuk tampilan (notasiIlmiah tetap ber-caret untuk uji). */
export const superskrip = (teks: string) =>
  teks.replace(/\^(-?\d+)/g, (_, d: string) => d.split('').map((c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)])).join(''))
