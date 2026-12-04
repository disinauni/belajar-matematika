import { useState } from 'react'
import { HURUF, kelompokMenurutUkuran, labelHimpunan } from '../lib/himpunan-bagian.js'

/**
 * Peraga kom.C38 -- korpus: "n saklar biner (masuk/tidak masuk), dengan
 * daftar seluruh himpunan bagian terisi bersamaan dan dikelompokkan
 * menurut ukurannya -- sehingga baris Pascal muncul sebagai cacah tiap
 * kelompok, dan jumlahnya adalah 2ⁿ. Dua fakta dalam satu gambar."
 * (Komponen "peraga daftar berkelompok", dipakai ulang dalam semangat.)
 */
export function PeragaSaklarBiner({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const [n, setN] = useState(4)
  const [mask, setMask] = useState(0b0101)
  const g = kelompokMenurutUkuran(n)
  const m = mask & ((1 << n) - 1)
  return (
    <div data-peraga-saklar={n} data-mask={m}>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
        <label className="flex items-center gap-1">
          n = <b>{n}</b>
          <input type="range" min={1} max={5} value={n} data-slider-hb onChange={(e) => setN(Number(e.target.value))} />
        </label>
        <span className="text-slate-500">{lang === 'id' ? `himpunan {${[...HURUF.slice(0, n)].join(', ')}}` : `the set {${[...HURUF.slice(0, n)].join(', ')}}`}</span>
      </div>
      <div className="mb-2 flex flex-wrap gap-1">
        {[...HURUF.slice(0, n)].map((h, i) => {
          const on = (m & (1 << i)) !== 0
          return (
            <button key={h} type="button" data-saklar-hb={h} onClick={() => setMask(m ^ (1 << i))} className={`rounded border px-2 py-1 text-sm ${on ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200' : 'border-slate-300 text-slate-500 dark:border-slate-600'}`}>
              {h}: {on ? (lang === 'id' ? 'masuk' : 'in') : lang === 'id' ? 'tidak' : 'out'}
            </button>
          )
        })}
        <span className="self-center text-sm text-slate-800 dark:text-slate-100">→ <b className="font-mono" data-himpunan-kini>{labelHimpunan(m, n)}</b></span>
      </div>
      {/* Label himpunan tak boleh patah di tengah ("{a," / "b}"); kalau tak muat di layar HP, grid digulir. */}
      <div className="overflow-x-auto">
        <div className="grid gap-1" data-grid-hb style={{ gridTemplateColumns: `repeat(${n + 1}, minmax(max-content, 1fr))` }}>
          {g.map((kel, k) => (
            <div key={k} className="rounded border border-slate-200 p-1 dark:border-slate-700" data-kelompok-ukuran={k} data-cacah-kelompok={kel.length}>
              <div className="mb-1 text-center text-[10px] text-slate-500">{lang === 'id' ? `ukuran ${k}` : `size ${k}`}</div>
              <div className="flex flex-col items-center gap-0.5">
                {kel.map((x) => (
                  <span key={x} className={`whitespace-nowrap rounded px-1 font-mono text-[10px] ${x === m ? 'bg-emerald-500 text-white' : 'text-slate-600 dark:text-slate-300'}`}>{labelHimpunan(x, n)}</span>
                ))}
              </div>
              <div className="mt-1 text-center text-xs font-semibold text-amber-700 dark:text-amber-300">{kel.length}</div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-800 dark:text-slate-100" data-jumlah-hb={2 ** n}>
        {g.map((k) => k.length).join(' + ')} = <b>{2 ** n}</b> = 2<sup>{n}</sup>
        <span className="ml-2 text-xs text-slate-500">{lang === 'id' ? `(baris ${n} segitiga Pascal, dan ${n} saklar yang masing-masing punya 2 posisi)` : `(row ${n} of Pascal’s triangle, and ${n} switches with 2 positions each)`}</span>
      </p>
    </div>
  )
}
