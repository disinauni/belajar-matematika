import { useState } from 'react'
import { PeragaJabaran } from './PeragaJabaran.js'
import { PeragaKumpulSuku } from './PeragaKumpulSuku.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { PilihKurungExercise } from './PilihKurungExercise.js'
import type { OpsiAsal } from './PilihKurungExercise.js'
import { IsianSymExercise } from './IsianSymExercise.js'
import type { HasilIsianSym } from './IsianSymExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'

/**
 * Komponen utama kom.C22. Peraga ungated; gerbang STRUK -> SYM -> NUM
 * (node ⚠: STRUK duluan, presedan C07/C11/C13/C19).
 */
export interface BinomialExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly strukN: number
  readonly strukK: number
  readonly opsiAsal: readonly OpsiAsal[]
  readonly symPrompt: string
  readonly periksaSym: (input: string) => HasilIsianSym
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#92). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function BinomialExercise(props: BinomialExerciseProps) {
  const { id, title, description, strukN, strukK, opsiAsal, symPrompt, periksaSym, numPrompt, numTarget, umpanBalikNum, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [symBenar, setSymBenar] = useState(false)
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
        {peraga && (
          <PeragaKumpulSuku label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
        )}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-jabaran-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Jabarkan, Lalu Kumpulkan' : 'Demo: Expand, Then Gather'}</div>
            <PeragaJabaran lang={lang} />
          </div>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Dari Mana Koefisiennya?' : 'Where Does the Coefficient Come From?'}</div>
        <PilihKurungExercise n={strukN} k={strukK} opsiAsal={opsiAsal} onSelesai={() => setStrukSelesai(true)} lang={lang} />
      </div>

      {strukSelesai && (
        <div data-section="sym" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Tulis Jabarannya' : 'Write the Expansion'}</div>
          <IsianSymExercise prompt={symPrompt} periksa={periksaSym} placeholder="a^4 + …" onBenar={() => setSymBenar(true)} lang={lang} />
        </div>
      )}

      {symBenar && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Satu Koefisien' : 'One Coefficient'}</div>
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
