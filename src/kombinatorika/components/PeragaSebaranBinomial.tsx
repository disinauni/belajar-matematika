import { useState } from 'react'
import { hitungKombinasi } from '../lib/kelas-susunan.js'
import { sebaranBinomial, tampilUrutan, urutanDenganK } from '../lib/sebaran-binomial.js'

/**
 * Peraga kom.C36 -- korpus: "sebaran binomial sebagai batang, dengan
 * tiap batang bisa dibuka menjadi daftar seluruh urutannya untuk n kecil.
 * Segitiga Pascal C20 muncul sebagai tinggi batang saat p = ½."
 * (Korpus: Mafs + peraga daftar; di sini SVG, presedan C23.)
 */
const lokal = (lang: 'id' | 'en') => (lang === 'id' ? 'id-ID' : 'en-US')
const P_PILIHAN = [0.2, 0.5, 0.7] as const

export function PeragaSebaranBinomial({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const [n, setN] = useState(4)
  const [p, setP] = useState<number>(0.5)
  const [buka, setBuka] = useState<number | null>(2)
  const s = sebaranBinomial(n, p)
  const W = 300
  const H = 150
  const B = 30
  const maks = Math.max(...s)
  const lebar = (W - 10) / (n + 1)
  const sy = (v: number) => H - B - (v / maks) * (H - B - 18)
  const btn = (aktif: boolean) => `rounded border px-2 py-0.5 text-xs ${aktif ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300'}`
  const k = buka !== null && buka <= n ? buka : null
  const fmt = (x: number) => x.toLocaleString(lokal(lang), { maximumFractionDigits: 4 })
  return (
    <div data-peraga-binomial={`${n}-${p}`}>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
        <label className="flex items-center gap-1">
          {lang === 'id' ? 'tembakan' : 'shots'} n = <b>{n}</b>
          <input type="range" min={1} max={8} value={n} data-slider-binomial onChange={(e) => setN(Number(e.target.value))} />
        </label>
        <span>{lang === 'id' ? 'peluang masuk p =' : 'chance of a hit p ='}</span>
        {P_PILIHAN.map((x) => (
          <button key={x} type="button" data-pilih-p={x} className={btn(p === x)} onClick={() => setP(x)}>
            {x.toLocaleString(lokal(lang))}
          </button>
        ))}
      </div>
      <div className="flex justify-center">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm" role="img" aria-label={lang === 'id' ? 'sebaran' : 'distribution'}>
          {s.map((v, i) => {
            const x = 5 + i * lebar
            return (
              <g key={i} data-batang-binomial={i} data-cacah-urutan={hitungKombinasi(n, i)} onClick={() => setBuka(i)} className="cursor-pointer">
                <rect x={x + 2} y={sy(v)} width={lebar - 4} height={H - B - sy(v)} className={k === i ? 'fill-blue-500' : 'fill-sky-300 dark:fill-sky-700'} />
                <text x={x + lebar / 2} y={sy(v) - 3} textAnchor="middle" className="fill-amber-700 text-[9px] font-semibold dark:fill-amber-300">
                  {hitungKombinasi(n, i)}
                </text>
                <text x={x + lebar / 2} y={H - B + 12} textAnchor="middle" className="fill-slate-600 text-[9px] dark:fill-slate-300">k={i}</text>
              </g>
            )
          })}
          <text x={W / 2} y={H - 4} textAnchor="middle" className="fill-slate-500 text-[8px]">
            {lang === 'id' ? 'angka di atas batang = C(n, k) = banyak urutan' : 'number above a bar = C(n, k) = the number of sequences'}
          </text>
        </svg>
      </div>
      {p === 0.5 && (
        <p className="text-center text-xs text-amber-700 dark:text-amber-300" data-baris-pascal>
          {lang === 'id' ? `p = ½: setiap urutan sama mungkin (1/${2 ** n}), jadi tinggi batang sebanding dengan baris ${n} segitiga Pascal (C20).` : `p = ½: every sequence is equally likely (1/${2 ** n}), so the bar heights are proportional to row ${n} of Pascal’s triangle (C20).`}
        </p>
      )}
      {k !== null && (
        <div className="mt-2 rounded border border-slate-200 p-2 text-xs dark:border-slate-700" data-daftar-urutan={k}>
          <div className="mb-1 text-slate-700 dark:text-slate-200">
            {lang === 'id' ? `Batang k = ${k} dibuka: urutan ${n} tembakan dengan tepat ${k} masuk (M) — ada C(${n}, ${k}) = ${hitungKombinasi(n, k)}.` : `Bar k = ${k} opened: the sequences of ${n} shots with exactly ${k} hits (H). There are C(${n}, ${k}) = ${hitungKombinasi(n, k)}.`}
          </div>
          {n <= 6 ? (
            <div className="flex flex-wrap gap-1">
              {urutanDenganK(n, k).map((u) => (
                <span key={u} className="rounded border border-slate-200 px-1 font-mono dark:border-slate-700">{tampilUrutan(u, lang)}</span>
              ))}
            </div>
          ) : (
            <p className="text-slate-500">{lang === 'id' ? '(terlalu banyak untuk didaftar di sini — geser n ke 6 atau kurang)' : '(too many to list here; slide n to 6 or less)'}</p>
          )}
          <p className="mt-1 text-slate-700 dark:text-slate-200">
            {lang === 'id' ? 'Tiap urutan itu berpeluang' : 'Each of those sequences has probability'} {fmt(p)}<sup>{k}</sup> × {fmt(1 - p)}<sup>{n - k}</sup>. P(k = {k}) = {hitungKombinasi(n, k)} × {fmt(p ** k * (1 - p) ** (n - k))} = <b>{fmt(s[k] as number)}</b>
          </p>
        </div>
      )}
    </div>
  )
}
