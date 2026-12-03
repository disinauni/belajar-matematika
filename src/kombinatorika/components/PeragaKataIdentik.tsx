import { useMemo, useState } from 'react'
import { hurufKata, indeksSalinan, kelompokkanSusunanKata } from '../lib/objek-identik.js'

/**
 * Peraga kom.C16 -- korpus: "peraga daftar berkelompok C10 dengan huruf-
 * huruf berulang, kelompok yang runtuh diwarnai per kelompok identiknya
 * sehingga terlihat mengapa pembaginya adalah hasil kali beberapa
 * faktorial". Satu keluarga dengan DaftarBerkelompok (C10/C14), tapi
 * objeknya salinan huruf berindeks (A₁, A₂) bukan benda bernama -- jadi
 * komponen tersendiri, bukan prop tambahan di DaftarBerkelompok.
 *
 * Tiap huruf kembar punya warna sendiri dan subskrip salinannya. Di dalam
 * satu kelompok yang runtuh, yang berbeda antar anggota hanyalah urutan
 * subskrip SATU warna dan urutan subskrip warna LAIN -- itulah 3! × 2!
 * yang terlihat, bukan dihafal.
 */
export interface PeragaKataIdentikProps {
  readonly pilihanKata: readonly string[]
  readonly lang?: 'id' | 'en'
}

const WARNA = [
  'text-blue-700 dark:text-blue-300',
  'text-amber-700 dark:text-amber-300',
  'text-emerald-700 dark:text-emerald-300',
  'text-fuchsia-700 dark:text-fuchsia-300',
]

export function PeragaKataIdentik({ pilihanKata, lang = 'id' }: PeragaKataIdentikProps) {
  const [kata, setKata] = useState(pilihanKata[0] ?? 'AAB')
  const [identik, setIdentik] = useState(false)

  const huruf = useMemo(() => hurufKata(kata), [kata])
  const salinan = useMemo(() => indeksSalinan(kata), [kata])
  const kelompok = useMemo(() => kelompokkanSusunanKata(kata, identik), [kata, identik])
  const warnaHuruf = useMemo(() => {
    const m = new Map<string, string>()
    const hitung = new Map<string, number>()
    for (const h of huruf) hitung.set(h, (hitung.get(h) ?? 0) + 1)
    let i = 0
    for (const [h, c] of hitung) if (c >= 2) m.set(h, WARNA[i++ % WARNA.length] as string)
    return m
  }, [huruf])

  const tulis = (s: readonly number[], kunci: string) =>
    s.map((i, j) => {
      const h = huruf[i] as string
      const w = warnaHuruf.get(h)
      return (
        <span key={`${kunci}-${j}`} className={w ? `font-semibold ${w}` : ''}>
          {h}
          {w && <sub>{salinan[i]}</sub>}
        </span>
      )
    })

  return (
    <div data-kata-peraga={kata} data-identik={identik ? 'ya' : 'tidak'} data-jumlah-kelompok-kata={kelompok.length}>
      <div className="mb-2 flex flex-wrap items-center gap-1">
        {pilihanKata.map((w) => (
          <button
            key={w}
            type="button"
            data-pilih-kata={w}
            onClick={() => setKata(w)}
            className={
              w === kata
                ? 'rounded border border-blue-400 bg-blue-50 px-2.5 py-1 font-mono text-sm text-blue-800 dark:border-blue-600 dark:bg-blue-900/30 dark:text-blue-200'
                : 'rounded border border-slate-300 bg-white px-2.5 py-1 font-mono text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }
          >
            {w}
          </button>
        ))}
      </div>
      <label className="mb-3 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        <input type="checkbox" checked={identik} onChange={(e) => setIdentik(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
        {lang === 'id' ? 'Huruf kembar dianggap identik (subskrip tak terbaca)?' : 'Treat repeated letters as identical (subscripts unreadable)?'}
      </label>

      <div className="space-y-1">
        {kelompok.map((g, i) => (
          <div key={i} className="rounded border border-slate-200 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800" data-baris-kata>
            <span className="font-mono text-slate-800 dark:text-slate-100">{identik ? g.kata : tulis(g.anggota[0] ?? [], `k${i}`)}</span>
            {identik && (
              <>
                <span
                  data-ukuran-kelompok-kata={g.anggota.length}
                  className="ml-2 inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/30 dark:text-amber-200"
                >
                  {lang === 'id' ? `ukuran ${g.anggota.length}` : `size ${g.anggota.length}`}
                </span>
                {g.anggota.length > 1 && (
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-xs">
                    {g.anggota.map((a, j) => (
                      <span key={j}>{tulis(a, `a${i}-${j}`)}</span>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id' ? `Jumlah baris: ${kelompok.length}` : `Rows: ${kelompok.length}`}
      </div>
    </div>
  )
}
