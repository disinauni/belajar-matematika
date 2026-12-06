import { useState } from 'react'
import { PeragaPangkasTebak } from './PeragaPangkasTebak.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import type { ButirEst } from './LedakanExercise.js'
import { PeragaRuangCari } from './PeragaRuangCari.js'
import { EstimasiOrdeExercise } from './EstimasiOrdeExercise.js'
import { PrediksiLipatExercise } from './PrediksiLipatExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'

/**
 * Komponen utama kom.C32. Peraga ungated; gerbang EST (dua butir) ->
 * PRED -> NUM (urutan literal korpus). EST memakai ulang instrumen C31.
 */
export interface RuangCariExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly butirEst: readonly ButirEst[]
  readonly predDari: number
  readonly predKe: number
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#96). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function RuangCariExercise(props: RuangCariExerciseProps) {
  const { id, title, description, butirEst, predDari, predKe, numPrompt, numTarget, umpanBalikNum, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [estBenar, setEstBenar] = useState(0)
  const [predSelesai, setPredSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {numBenar && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga ? (
          <>
            <PeragaPangkasTebak label={peraga.label} pemicu={peraga.pemicu} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Dua Strategi Berdampingan' : 'Demo: Two Strategies Side by Side'}</div>
            <PeragaRuangCari lang={lang} />
          </>
        )}
      </div>

      <div data-section="est" className="mt-4 space-y-3">
        <div className={label}>{lang === 'id' ? 'Seberapa Besar Ruangnya?' : 'How Big Is the Space?'}</div>
        {butirEst.map((b, i) =>
          i <= estBenar ? (
            <div key={i} data-butir-est={i}>
              <EstimasiOrdeExercise prompt={b.prompt} log10Sebenarnya={b.log10} onBenar={() => setEstBenar((x) => Math.max(x, i + 1))} lang={lang} />
            </div>
          ) : null,
        )}
      </div>

      {estBenar >= butirEst.length && (
        <div data-section="pred" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Tebak Dulu' : 'Guess First'}</div>
          <PrediksiLipatExercise dari={predDari} ke={predKe} onSelesai={() => setPredSelesai(true)} lang={lang} />
        </div>
      )}

      {predSelesai && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Hitung' : 'Compute'}</div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} umpanBalik={umpanBalikNum} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}

      {numBenar && explanation && (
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
