import { useState } from 'react'
import { putar, samaDiputar } from '../lib/melingkar.js'
import type { Susunan } from '../lib/melingkar.js'
import { MejaBundar } from './MejaBundar.js'

/**
 * Instrumen MANIP kom.C27 -- korpus: "putar sampai susunan ini sama dengan
 * yang itu -- bisa atau tidak?". Tiap pasangan: meja kiri tetap, meja kanan
 * bisa diputar. "Sudah sama" hanya diterima bila putarannya memang cocok;
 * "tidak bisa" hanya diterima bila tak ada putaran yang cocok. Pasangan
 * kedua sengaja berarah putaran terbalik (miskonsepsi #4).
 */
export interface PasanganMeja {
  readonly target: Susunan
  readonly awal: Susunan
}

type Jawab = 'benar' | 'salah-belum-sama' | 'salah-bisa'

export function PutarSamaExercise({ pasangan, nama, onBenar, lang = 'id' }: { pasangan: readonly PasanganMeja[]; nama: readonly string[]; onBenar?: () => void; lang?: 'id' | 'en' }) {
  const [rot, setRot] = useState<readonly number[]>(pasangan.map(() => 0))
  const [jawab, setJawab] = useState<readonly (Jawab | null)[]>(pasangan.map(() => null))
  const selesai = jawab.every((j) => j === 'benar')
  const btn = 'rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200'

  const set = (i: number, j: Jawab) => {
    const baru = jawab.map((x, k) => (k === i ? j : x))
    setJawab(baru)
    if (baru.every((x) => x === 'benar')) onBenar?.()
  }

  return (
    <div data-manip-putar-status={selesai ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'Putar meja kanan. Bisakah ia dibuat sama persis dengan meja kiri — siapa duduk di sebelah kanan siapa?' : 'Rotate the right-hand table. Can it be made exactly the same as the left-hand table — who sits to the right of whom?'}
      </p>
      <div className="space-y-3">
        {pasangan.map((p, i) => {
          const kini = putar(p.awal, rot[i] ?? 0)
          const j = jawab[i]
          return (
            <div key={i} data-pasangan={i} data-jawab={j ?? ''} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <MejaBundar susunan={p.target} nama={nama} ukuran={120} lang={lang} />
                <span className="text-slate-400">?</span>
                <MejaBundar susunan={kini} nama={nama} ukuran={120} lang={lang} />
              </div>
              <div className="mt-1 flex flex-wrap justify-center gap-1">
                <button type="button" data-putar-pasangan={`${i}`} disabled={j === 'benar'} className={btn} onClick={() => setRot(rot.map((r, k) => (k === i ? r + 1 : r)))}>{lang === 'id' ? '↺ putar' : '↺ rotate'}</button>
                <button type="button" data-jawab-sama={i} disabled={j === 'benar'} className={btn} onClick={() => set(i, kini.join() === p.target.join() ? 'benar' : 'salah-belum-sama')}>{lang === 'id' ? 'sudah sama' : 'now identical'}</button>
                <button type="button" data-jawab-tidak={i} disabled={j === 'benar'} className={btn} onClick={() => set(i, samaDiputar(p.target, p.awal) ? 'salah-bisa' : 'benar')}>{lang === 'id' ? 'tidak bisa disamakan' : 'cannot be matched'}</button>
              </div>
              {j && (
                <p className={`mt-1 text-center text-sm ${j === 'benar' ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                  {j === 'benar'
                    ? samaDiputar(p.target, p.awal)
                      ? lang === 'id' ? 'Sama: setiap orang punya tetangga kiri dan kanan yang sama. Susunan ini satu kelompok.' : 'The same: everyone has the same neighbours on the left and on the right. These arrangements are one group.'
                      : lang === 'id' ? 'Benar, tidak bisa: urutannya sama tapi ARAH-nya terbalik. Tetangga kanan jadi tetangga kiri — di meja, itu susunan lain. (Di kalung, yang boleh dibalik, keduanya sama.)' : 'Right, it cannot: the order is the same but the DIRECTION is reversed. Right-hand neighbours become left-hand neighbours — at a table, that is a different arrangement. (On a necklace, which may be flipped, the two are the same.)'
                    : j === 'salah-belum-sama'
                      ? lang === 'id' ? 'Belum sama — lihat siapa yang duduk di kursi atas.' : 'Not the same yet — look at who sits in the top seat.'
                      : lang === 'id' ? 'Coba putar lagi — ada putaran yang membuatnya sama.' : 'Try rotating again — there is a rotation that makes them the same.'}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
