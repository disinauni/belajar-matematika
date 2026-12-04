import { useState } from 'react'
import { SYARAT, labelTupel, semesta, teksSyarat } from '../lib/peluang-rasio.js'
import type { IdSyarat } from '../lib/peluang-rasio.js'

/**
 * Peraga daftar tersaring kom.C34 (dipakai ulang C35) -- korpus: "dua
 * peraga daftar bersusun (semesta di atas, yang memenuhi di bawah,
 * DISARING DARI DAFTAR YANG SAMA), dengan rasionya tertulis. Bahwa
 * keduanya berasal dari satu daftar adalah seluruh pencegahan
 * miskonsepsi utamanya."
 *
 * `berurut` bisa dikendalikan dari luar (C35: saklar identitas yang
 * mengubah semesta DAN saringan sekaligus, karena saringan dihitung dari
 * daftar semesta yang sama -- bukan dari daftar kedua).
 */
export interface PeragaDaftarTersaringProps {
  readonly berurut?: boolean
  readonly syaratAwal?: IdSyarat
  readonly lang?: 'id' | 'en'
}

export function PeragaDaftarTersaring({ berurut = false, syaratAwal = 'dua-putri', lang = 'id' }: PeragaDaftarTersaringProps) {
  const [syarat, setSyarat] = useState<IdSyarat>(syaratAwal)
  const S = semesta(berurut)
  const lolos = S.filter(SYARAT[syarat].uji)
  const chip = (aktif: boolean) => `rounded border px-1.5 py-0.5 font-mono text-[11px] ${aktif ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200' : 'border-slate-200 text-slate-500 dark:border-slate-700'}`
  return (
    <div data-daftar-tersaring={syarat} data-berurut={String(berurut)} data-cacah-semesta={S.length} data-cacah-lolos={lolos.length}>
      <div className="mb-2 flex flex-wrap items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
        {lang === 'id' ? 'Kejadian:' : 'Event:'}
        {(Object.keys(SYARAT) as IdSyarat[]).map((id) => (
          <button key={id} type="button" data-pilih-syarat={id} onClick={() => setSyarat(id)} className={`rounded border px-2 py-0.5 ${syarat === id ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'border-slate-300 dark:border-slate-600'}`}>
            {teksSyarat(id, lang)}
          </button>
        ))}
      </div>
      <div className="rounded border border-slate-200 p-2 dark:border-slate-700">
        <div className="mb-1 text-xs text-slate-500">
          {lang === 'id' ? `Semesta — semua ${berurut ? 'urutan (pertama, kedua)' : 'pasangan {tak berurut}'}: ` : `All outcomes — every ${berurut ? 'order (first, second)' : '{unordered} pair'}: `}
          <b data-n-semesta>{S.length}</b>
        </div>
        <div className="flex flex-wrap gap-1">
          {S.map((t) => (
            <span key={t.join()} className={chip(SYARAT[syarat].uji(t))}>{labelTupel(t, berurut)}</span>
          ))}
        </div>
      </div>
      <div className="ml-4 mt-1 border-l-2 border-emerald-400 pl-2">
        <div className="mb-1 text-xs text-slate-500">
          {lang === 'id' ? `Yang memenuhi "${SYARAT[syarat].teks}" — disaring dari daftar DI ATAS: ` : `Those where "${teksSyarat(syarat, lang)}" — filtered from the list ABOVE: `}
          <b data-n-lolos>{lolos.length}</b>
        </div>
        <div className="flex flex-wrap gap-1">
          {lolos.map((t) => (
            <span key={t.join()} className={chip(true)}>{labelTupel(t, berurut)}</span>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-800 dark:text-slate-100" data-rasio={`${lolos.length}/${S.length}`}>
        P({teksSyarat(syarat, lang)}) = <b>{lolos.length}</b> / <b>{S.length}</b>
      </p>
    </div>
  )
}
