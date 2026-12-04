import { useState } from 'react'
import { T, semuaJalur } from '../lib/tangga.js'
import type { Jalur } from '../lib/tangga.js'

/**
 * Peraga kom.C29 -- korpus: "tangga yang bisa dinaiki siswa dengan langkah
 * 1 atau 2, daftar semua jalur untuk n kecil, dan tabel yang terisi
 * sendiri; menyorot satu baris tabel menyorot DUA baris di atasnya dan
 * memecah daftar jalurnya jadi dua warna menurut langkah terakhir".
 * `batas` membatasi tabel (5 sebelum PRED -- korpus: PRED "sebelum
 * tabelnya dilanjutkan").
 */
const BATAS_DAFTAR = 7

export function PeragaTangga({ batas, lang = 'id' }: { batas: number; lang?: 'id' | 'en' }) {
  const [n, setN] = useState(4)
  const [jalan, setJalan] = useState<Jalur>([])
  const tinggi = jalan.reduce<number>((a, x) => a + x, 0)
  const daftar = n <= BATAS_DAFTAR ? semuaJalur(n) : []
  const akhir1 = daftar.filter((j) => j[j.length - 1] === 1)
  const akhir2 = daftar.filter((j) => j[j.length - 1] === 2)
  const lbl = (j: Jalur) => j.join('+')
  const btn = 'rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200'
  const kolom = (js: readonly Jalur[], warna: string, judul: string, data: string) => (
    <div data-kolom-jalur={data} data-cacah={js.length}>
      <div className={`mb-0.5 text-xs font-medium ${warna}`}>{judul}</div>
      <div className="flex flex-wrap gap-1">
        {js.map((j) => (
          <span key={lbl(j)} className={`rounded px-1 font-mono text-[11px] ${warna} ${tinggi === n && lbl(j) === lbl(jalan) ? 'ring-2 ring-blue-500' : ''}`}>
            {lbl(j)}
          </span>
        ))}
      </div>
    </div>
  )

  return (
    <div data-peraga-tangga={n} data-batas-tabel={batas}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[9rem_1fr]">
        <table className="text-xs text-slate-700 dark:text-slate-200">
          <thead>
            <tr>
              <th className="border px-2 py-0.5 dark:border-slate-700">n</th>
              <th className="border px-2 py-0.5 dark:border-slate-700">T(n)</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: batas }, (_, i) => i + 1).map((r) => {
              const kelas = r === n ? 'bg-blue-100 font-semibold dark:bg-blue-900/40' : r === n - 1 ? 'bg-rose-100 dark:bg-rose-900/30' : r === n - 2 ? 'bg-sky-100 dark:bg-sky-900/30' : ''
              return (
                <tr key={r} data-baris={r} onClick={() => { setN(r); setJalan([]) }} className={`cursor-pointer ${kelas}`}>
                  <td className="border px-2 py-0.5 text-center dark:border-slate-700">{r}</td>
                  <td className="border px-2 py-0.5 text-center dark:border-slate-700" data-nilai-t={T(r)}>{T(r)}</td>
                </tr>
              )
            })}
            {batas < 10 && (
              <tr>
                <td className="border px-2 py-0.5 text-center text-slate-400 dark:border-slate-700">{batas + 1}</td>
                <td className="border px-2 py-0.5 text-center text-slate-400 dark:border-slate-700">?</td>
              </tr>
            )}
          </tbody>
        </table>
        <div>
          <div className="mb-1 text-xs text-slate-500">
            {lang === 'id' ? `Klik baris tabel. Sekarang: n = ${n}. Naiki sendiri:` : `Click a table row. Now: n = ${n}. Climb it yourself:`}
          </div>
          <div className="mb-2 flex flex-wrap items-center gap-1">
            <button type="button" data-langkah="1" className={btn} disabled={tinggi + 1 > n} onClick={() => setJalan([...jalan, 1])}>+1</button>
            <button type="button" data-langkah="2" className={btn} disabled={tinggi + 2 > n} onClick={() => setJalan([...jalan, 2])}>+2</button>
            <button type="button" className={btn} onClick={() => setJalan([])}>{lang === 'id' ? 'ulang' : 'reset'}</button>
            <span className="font-mono text-xs text-slate-700 dark:text-slate-200" data-jalan={lbl(jalan)}>
              {jalan.length ? lbl(jalan) : '—'} ({lang === 'id' ? 'anak tangga' : 'stair'} {tinggi}/{n})
            </span>
          </div>
          {n <= BATAS_DAFTAR ? (
            <div className="grid grid-cols-2 gap-2">
              {kolom(akhir1, 'text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-900/20', lang === 'id' ? `langkah terakhir 1: ${akhir1.length} = T(${n - 1})` : `last step 1: ${akhir1.length} = T(${n - 1})`, '1')}
              {kolom(akhir2, 'text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/20', lang === 'id' ? `langkah terakhir 2: ${akhir2.length} = T(${n - 2})` : `last step 2: ${akhir2.length} = T(${n - 2})`, '2')}
            </div>
          ) : (
            <p className="text-xs text-slate-500">{lang === 'id' ? `Untuk n = ${n} ada ${T(n)} jalur — terlalu banyak untuk didaftar. Tabelnya tetap tahu, karena ia tidak mendaftar.` : `For n = ${n} there are ${T(n)} paths — too many to list. The table still knows, because it does not list them.`}</p>
          )}
        </div>
      </div>
    </div>
  )
}
