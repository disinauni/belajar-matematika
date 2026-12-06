import { useState } from 'react'
import { PeragaSetahun } from './PeragaSetahun.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import type { TripelSimetri } from '../lib/simetri.js'
import { PeragaLedakan } from './PeragaLedakan.js'
import { PrediksiWaktuExercise } from './PrediksiWaktuExercise.js'
import { EstimasiOrdeExercise } from './EstimasiOrdeExercise.js'
import { CocokTripelExercise } from './CocokTripelExercise.js'

/**
 * Komponen utama kom.C31. Peraga ungated; gerbang PRED -> EST (dua butir)
 * -> COCOK (urutan literal korpus).
 */
export interface ButirEst {
  readonly prompt: string
  readonly log10: number
}

export interface LedakanExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly butirPred: readonly number[]
  readonly butirEst: readonly ButirEst[]
  readonly tripel: readonly TripelSimetri[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#96). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function LedakanExercise({ id, title, description, butirPred, butirEst, tripel, explanation, lang = 'id', peraga, sesudahPeraga }: LedakanExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [predSelesai, setPredSelesai] = useState(false)
  const [estBenar, setEstBenar] = useState(0)
  const [cocokSelesai, setCocokSelesai] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {cocokSelesai && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga ? (
          <>
            <PeragaSetahun label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Empat Kurva Pertumbuhan' : 'Demo: Four Growth Curves'}</div>
            <PeragaLedakan lang={lang} />
          </>
        )}
      </div>

      <div data-section="pred" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Tebak Dulu' : 'Guess First'}</div>
        <PrediksiWaktuExercise butir={butirPred} onSelesai={() => setPredSelesai(true)} lang={lang} />
      </div>

      {predSelesai && (
        <div data-section="est" className="mt-4 space-y-3">
          <div className={label}>{lang === 'id' ? 'Berapa Angka Nolnya?' : 'How Many Zeros?'}</div>
          {butirEst.map((b, i) =>
            i <= estBenar ? (
              <div key={i} data-butir-est={i}>
                <EstimasiOrdeExercise prompt={b.prompt} log10Sebenarnya={b.log10} onBenar={() => setEstBenar((x) => Math.max(x, i + 1))} lang={lang} />
              </div>
            ) : null,
          )}
        </div>
      )}

      {estBenar >= butirEst.length && (
        <div data-section="cocok" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Layak atau Tidak?' : 'Feasible or Not?'}</div>
          <CocokTripelExercise
            tripel={tripel}
            judulKolom={lang === 'id' ? ['Masalah', 'Waktu @ 1 µs', 'Layak?'] : ['Problem', 'Time @ 1 µs', 'Feasible?']}
            katexKolom={[false, false, false]}
            instruksi={lang === 'id' ? 'Pasangkan tiap masalah dengan waktunya dan dengan keputusan apakah mencoba semua kemungkinan itu layak.' : 'Match each problem with its time and with the decision on whether trying every possibility is feasible.'}
            onSelesai={() => setCocokSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {cocokSelesai && explanation && (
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
