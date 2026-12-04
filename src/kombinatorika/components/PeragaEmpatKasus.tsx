import { useMemo, useState } from 'react'
import { kelompokkan, rumusKasus } from '../lib/empat-kasus.js'

/**
 * Peraga kom.C26 -- korpus: "matriks 2×2 kasus yang hidup: dua saklar
 * identitas (objek, kotak) di atas, dan peraga daftar berkelompok di bawah
 * yang mengelompokkan ulang dirinya setiap saklar dipindah. Empat rumus
 * muncul sebagai akibat." Saklar ketiga "boleh kosong" = dimensi ketiga
 * yang korpus sebut sering dilupakan. Setiap angka di matriks dihitung
 * dari pengelompokan, bukan dari rumus.
 */
const K = 4
const N = 3

export function PeragaEmpatKasus({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const [objekIdentik, setObjekIdentik] = useState(false)
  const [kotakIdentik, setKotakIdentik] = useState(false)
  const [bolehKosong, setBolehKosong] = useState(true)
  const kelompok = useMemo(() => kelompokkan(K, N, objekIdentik, kotakIdentik, bolehKosong), [objekIdentik, kotakIdentik, bolehKosong])
  const saklar = (on: boolean, set: (v: boolean) => void, data: string, a: string, b: string) => (
    <div className="flex overflow-hidden rounded border border-slate-300 text-xs dark:border-slate-600" data-saklar={data} data-nilai={on ? b : a}>
      {[a, b].map((t, i) => (
        <button key={t} type="button" data-pilih={`${data}-${i === 0 ? 'a' : 'b'}`} onClick={() => set(i === 1)} className={(i === 1) === on ? 'bg-blue-600 px-2 py-1 text-white' : 'px-2 py-1 text-slate-600 dark:text-slate-300'}>
          {t}
        </button>
      ))}
    </div>
  )
  const sel = (oi: boolean, ki: boolean) => {
    const aktif = oi === objekIdentik && ki === kotakIdentik
    const r = rumusKasus(K, N, oi, ki, bolehKosong, lang)
    const cacah = kelompokkan(K, N, oi, ki, bolehKosong).length
    return (
      <td key={`${oi}${ki}`} data-sel={`${oi ? 'identik' : 'beda'}-${ki ? 'identik' : 'beda'}`} data-cacah={cacah} className={`border px-2 py-1.5 align-top dark:border-slate-700 ${aktif ? 'bg-blue-50 ring-2 ring-blue-400 dark:bg-blue-900/30' : ''}`}>
        <div className="text-lg font-semibold text-slate-800 dark:text-slate-100">{cacah}</div>
        <div className="text-[11px] text-slate-500">{r.rumus}</div>
      </td>
    )
  }
  return (
    <div data-peraga-empat-kasus={`${objekIdentik ? 'identik' : 'beda'}-${kotakIdentik ? 'identik' : 'beda'}-${bolehKosong ? 'boleh' : 'tidak'}`} data-cacah-kelompok={kelompok.length}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? `${K} objek (1, 2, 3, 4) ke ${N} kotak (x, y, z): ${N ** K} penempatan mentah.` : `${K} objects (1, 2, 3, 4) into ${N} boxes (x, y, z): ${N ** K} raw placements.`}
      </p>
      <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
        <span className="flex items-center gap-1">{lang === 'id' ? 'objek' : 'objects'} {saklar(objekIdentik, setObjekIdentik, 'objek', lang === 'id' ? 'beda' : 'distinct', lang === 'id' ? 'identik' : 'identical')}</span>
        <span className="flex items-center gap-1">{lang === 'id' ? 'kotak' : 'boxes'} {saklar(kotakIdentik, setKotakIdentik, 'kotak', lang === 'id' ? 'beda' : 'distinct', lang === 'id' ? 'identik' : 'identical')}</span>
        <span className="flex items-center gap-1">{lang === 'id' ? 'kotak kosong' : 'empty boxes'} {saklar(!bolehKosong, (v) => setBolehKosong(!v), 'kosong', lang === 'id' ? 'boleh' : 'allowed', lang === 'id' ? 'tidak boleh' : 'not allowed')}</span>
      </div>
      <table className="mb-2 w-full border-collapse text-xs text-slate-700 dark:text-slate-200">
        <thead>
          <tr>
            <th className="border px-2 py-1 dark:border-slate-700"></th>
            <th className="border px-2 py-1 dark:border-slate-700">{lang === 'id' ? 'kotak beda' : 'distinct boxes'}</th>
            <th className="border px-2 py-1 dark:border-slate-700">{lang === 'id' ? 'kotak identik' : 'identical boxes'}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th className="border px-2 py-1 text-left dark:border-slate-700">{lang === 'id' ? 'objek beda' : 'distinct objects'}</th>
            {sel(false, false)}
            {sel(false, true)}
          </tr>
          <tr>
            <th className="border px-2 py-1 text-left dark:border-slate-700">{lang === 'id' ? 'objek identik' : 'identical objects'}</th>
            {sel(true, false)}
            {sel(true, true)}
          </tr>
        </tbody>
      </table>
      <div className="mb-1 text-xs text-slate-500">
        {lang === 'id' ? `Daftar berkelompok: ${kelompok.length} kelompok (×n = berapa penempatan mentah di dalamnya)` : `Grouped list: ${kelompok.length} groups (×n = how many raw placements are inside)`}
      </div>
      <div className="flex max-h-48 flex-wrap gap-1 overflow-y-auto">
        {kelompok.map((g) => (
          <span key={g.kunci} data-kelompok={g.kunci} className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:text-slate-200">
            {g.kunci}
            {g.ukuran > 1 && <span className="ml-1 text-slate-400">×{g.ukuran}</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
