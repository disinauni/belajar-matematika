import { useState } from 'react'
import { cacahKeTitik, kataDariJalur, tampilKata } from '../lib/grid.js'
import type { JalurTitik } from '../lib/grid.js'
import { GridJalur } from './GridJalur.js'

/**
 * Peraga kom.C30 -- korpus: "grid dengan jalur yang DIGAMBAR siswa, dan
 * kata KKAKAA yang tertulis sendiri di bawahnya saat jalur digambar --
 * dua representasi objek yang sama, sekali lagi berpasangan. Sel-sel grid
 * juga bisa diisi cacah jalur ke sel itu, memperlihatkan segitiga Pascal
 * muncul dari geometri."
 */
export function PeragaGrid({ m, n, lang = 'id' }: { m: number; n: number; lang?: 'id' | 'en' }) {
  const [jalur, setJalur] = useState<JalurTitik>([[0, 0]])
  const [cacah, setCacah] = useState(false)
  const kata = kataDariJalur(jalur)
  const lengkap = kata.length === m + n
  const btn = 'rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200'
  return (
    <div data-peraga-grid={kata} data-tampil-cacah={String(cacah)}>
      <div className="flex flex-col items-center gap-1">
        <GridJalur m={m} n={n} jalur={jalur} onKlik={(t) => setJalur([...jalur, t])} tampilCacah={cacah} />
        <div className="font-mono text-lg tracking-widest text-slate-800 dark:text-slate-100" data-kata={kata}>
          {tampilKata(kata, lang) || '·'}
          <span className="text-slate-300">{'_'.repeat(m + n - kata.length)}</span>
        </div>
        <div className="flex flex-wrap justify-center gap-1">
          <button type="button" className={btn} disabled={jalur.length <= 1} onClick={() => setJalur(jalur.slice(0, -1))}>{lang === 'id' ? 'mundur satu' : 'undo'}</button>
          <button type="button" className={btn} onClick={() => setJalur([[0, 0]])}>{lang === 'id' ? 'ulang' : 'reset'}</button>
          <label className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
            <input type="checkbox" data-toggle-cacah checked={cacah} onChange={(e) => setCacah(e.target.checked)} />
            {lang === 'id' ? 'tulis cacah jalur ke tiap titik' : 'write the number of paths at each point'}
          </label>
        </div>
        <p className="text-center text-xs text-slate-600 dark:text-slate-300">
          {lengkap
            ? lang === 'id'
              ? `Jalur lengkap. Katanya punya ${m} K dan ${n} A — seperti SETIAP jalur ke (${m}, ${n}). Ada ${cacahKeTitik(m, n)} kata seperti itu: C(${m + n}, ${m}).`
              : `Path complete. Its word has ${m} R and ${n} U — like EVERY path to (${m}, ${n}). There are ${cacahKeTitik(m, n)} such words: C(${m + n}, ${m}).`
            : lang === 'id'
              ? `Klik titik bercincin untuk melangkah ke kanan (K) atau ke atas (A). Tujuan: (${m}, ${n}).`
              : `Click a ringed point to step right (R) or up (U). Target: (${m}, ${n}).`}
        </p>
      </div>
    </div>
  )
}
