import { useState } from 'react'
import type { IdSyarat } from '../lib/peluang-rasio.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PeragaDaftarTersaring } from './PeragaDaftarTersaring.js'
import { PeragaSaringPasangan } from './PeragaSaringPasangan.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { SusunRasioExercise } from './SusunRasioExercise.js'
import { IsianPecahanExercise } from './IsianPecahanExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'

/**
 * Komponen utama kom.C34. Peraga ungated; gerbang STRUK -> NUM -> PG.
 * Menyimpang dari urutan literal korpus (NUM, STRUK, PG): node ⚠ dan
 * korpus sendiri menyatakan "NUM sepenuhnya buta terhadap kesalahannya",
 * jadi STRUK (pembilang/penyebut dinamai) harus mendahului angka.
 */
export interface RasioExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly syaratStruk: IdSyarat
  readonly numPrompt: string
  readonly numTarget: readonly [number, number]
  readonly umpanBalikNum: (p: number, q: number) => string | null
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#98). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function RasioExercise(props: RasioExerciseProps) {
  const { id, title, description, syaratStruk, numPrompt, numTarget, umpanBalikNum, pgPrompt, pgOpsi, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {pgBenar && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga && <PeragaSaringPasangan label={peraga.label} pemicu={peraga.pemicu} onDicoba={() => setPeragaDicoba(true)} lang={lang} />}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-daftar-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Satu Daftar, Dua Cacah' : 'Demo: One List, Two Counts'}</div>
            <PeragaDaftarTersaring lang={lang} />
          </div>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Namai Pembilang dan Penyebut' : 'Name Numerator and Denominator'}</div>
        <SusunRasioExercise syarat={syaratStruk} onSelesai={() => setStrukSelesai(true)} lang={lang} />
      </div>

      {strukSelesai && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Hitung' : 'Compute'}</div>
          <IsianPecahanExercise prompt={numPrompt} target={numTarget} umpanBalik={umpanBalikNum} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}

      {numBenar && (
        <div data-section="pg" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Periksa Pekerjaan Orang Lain' : "Check Someone's Work"}</div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && explanation && (
        <div data-section="explanation" className="mt-3">
          {!showExplanation ? (
            <button type="button" onClick={() => setShowExplanation(true)} className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              {lang === 'id' ? 'Lihat Penjelasan' : 'Show Explanation'}
            </button>
          ) : (
            <div role="note" className="rounded border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200">
              {explanation}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
