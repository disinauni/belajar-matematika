import { useMemo, useState } from 'react'
import { balik, kelasMelingkar, kunciMelingkar, putar, semuaSusunan } from '../lib/melingkar.js'
import type { Susunan } from '../lib/melingkar.js'
import { MejaBundar } from './MejaBundar.js'

/**
 * Peraga kom.C27 -- korpus: "meja bundar dengan orang-orang yang bisa
 * diputar bersama-sama; daftar berkelompok C10 di samping, dan seluruh
 * anggota satu kelompok tersorot serentak saat mejanya diputar. Bahwa
 * kelompoknya berukuran n terlihat, tidak diceritakan." Saklar kalung
 * menggabung tiap kelompok dengan bayangan cerminnya (ukuran 2n).
 */
export function PeragaMelingkar({ nama, lang = 'id' }: { nama: readonly string[]; lang?: 'id' | 'en' }) {
  const n = nama.length
  const semua = useMemo(() => semuaSusunan(n), [n])
  const [s, setS] = useState<Susunan>(() => Array.from({ length: n }, (_, i) => i))
  const [kalung, setKalung] = useState(false)
  const kelas = useMemo(() => kelasMelingkar(n, kalung), [n, kalung])
  const kunci = kunciMelingkar(s, kalung)
  const lbl = (x: Susunan) => x.map((o) => nama[o]?.[0]).join('')
  const btn = 'rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200'

  return (
    <div data-peraga-melingkar={lbl(s)} data-kelas-aktif={kunci} data-cacah-kelas={kelas.length}>
      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-1">
          <MejaBundar susunan={s} nama={nama} lang={lang} />
          <div className="flex flex-wrap justify-center gap-1">
            <button type="button" data-putar="kiri" className={btn} onClick={() => setS(putar(s, 1))}>{lang === 'id' ? '↺ putar' : '↺ rotate'}</button>
            <button type="button" data-putar="kanan" className={btn} onClick={() => setS(putar(s, -1))}>{lang === 'id' ? 'putar ↻' : 'rotate ↻'}</button>
            <button type="button" data-balik className={btn} onClick={() => setS(balik(s))}>{lang === 'id' ? 'balik' : 'flip'}</button>
            <button type="button" data-susunan-lain className={btn} onClick={() => setS(semua[(semua.findIndex((x) => x.join() === s.join()) + 7) % semua.length] as Susunan)}>
              {lang === 'id' ? 'susunan lain' : 'another arrangement'}
            </button>
          </div>
          <label className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
            <input type="checkbox" data-kalung checked={kalung} onChange={(e) => setKalung(e.target.checked)} />
            {lang === 'id' ? 'kalung (boleh dibalik)' : 'necklace (may be flipped)'}
          </label>
        </div>
        <div>
          <div className="mb-1 text-xs text-slate-500">
            {lang === 'id'
              ? `${semua.length} susunan berderet (dibaca searah jarum jam dari kursi atas), dikelompokkan: ${kelas.length} kelompok`
              : `${semua.length} row arrangements (read clockwise from the top seat), grouped: ${kelas.length} groups`}
          </div>
          <div className="space-y-0.5">
            {kelas.map((k) => {
              const aktif = k.kunci === kunci
              return (
                <div key={k.kunci} data-kelas={k.kunci} data-aktif={String(aktif)} data-ukuran={k.anggota.length} className={`flex flex-wrap gap-1 rounded px-1 py-0.5 ${aktif ? 'bg-amber-100 dark:bg-amber-900/30' : ''}`}>
                  {k.anggota.map((a) => (
                    <span key={a.join()} className={`font-mono text-xs ${a.join() === s.join() ? 'font-bold text-amber-800 underline dark:text-amber-200' : aktif ? 'text-amber-800 dark:text-amber-200' : 'text-slate-500'}`}>
                      {lbl(a)}
                    </span>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
