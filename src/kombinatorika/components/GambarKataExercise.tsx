import { useState } from 'react'
import { kataDariJalur, tampilKata } from '../lib/grid.js'
import type { JalurTitik } from '../lib/grid.js'
import { GridJalur } from './GridJalur.js'

/**
 * Instrumen MANIP kom.C30 -- korpus: "menggambar jalur dengan kata
 * tertentu". Kata hanya diberikan; siswa menggambar di grid dengan
 * mengklik titik (bukan mengetik huruf) -- penerjemahan kata -> geometri.
 * Kata tidak ditampilkan saat menggambar; diperiksa setelah jalur lengkap.
 */
export function GambarKataExercise({ m, n, target, onBenar, lang = 'id' }: { m: number; n: number; target: string; onBenar?: () => void; lang?: 'id' | 'en' }) {
  const [jalur, setJalur] = useState<JalurTitik>([[0, 0]])
  const [status, setStatus] = useState<'gambar' | 'salah' | 'benar'>('gambar')
  const tambah = (t: readonly [number, number]) => {
    if (status === 'benar') return
    const baru = [...jalur, t]
    setJalur(baru)
    if (baru.length === m + n + 1) {
      const ok = kataDariJalur(baru) === target
      setStatus(ok ? 'benar' : 'salah')
      if (ok) onBenar?.()
    } else setStatus('gambar')
  }
  return (
    <div data-manip-grid-status={status === 'benar' ? 'benar' : 'belum'} data-hasil-gambar={status}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? (
          <>Gambar jalur yang katanya <span className="font-mono font-semibold tracking-widest">{target}</span> (K = kanan, A = atas), dengan mengklik titik-titik grid.</>
        ) : (
          <>Draw the path whose word is <span className="font-mono font-semibold tracking-widest">{tampilKata(target, lang)}</span> (R = right, U = up) by clicking points on the grid.</>
        )}
      </p>
      <div className="flex flex-col items-center gap-1">
        <GridJalur m={m} n={n} jalur={jalur} {...(status === 'benar' ? {} : { onKlik: tambah })} />
        {status !== 'benar' && (
          <button type="button" className="rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-700 dark:border-slate-600 dark:text-slate-200" onClick={() => { setJalur([[0, 0]]); setStatus('gambar') }}>
            {lang === 'id' ? 'ulang' : 'reset'}
          </button>
        )}
      </div>
      {status === 'salah' && (
        <div role="alert" className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {lang === 'id' ? `Jalurmu berkata ${kataDariJalur(jalur)}, bukan ${target}. Huruf ke berapa yang pertama berbeda?` : `Your path says ${tampilKata(kataDariJalur(jalur), lang)}, not ${tampilKata(target, lang)}. Which letter is the first one that differs?`}
        </div>
      )}
      {status === 'benar' && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Tepat. Satu kata, satu jalur — kamu baru saja menjalankan pemasangannya dari arah kata ke gambar.' : 'Exactly. One word, one path — you have just run the pairing in the direction from word to picture.'}
        </div>
      )}
    </div>
  )
}
