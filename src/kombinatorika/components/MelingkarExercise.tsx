import { useState } from 'react'
import { PeragaMelingkar } from './PeragaMelingkar.js'
import { PeragaPutarMeja } from './PeragaPutarMeja.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { PutarSamaExercise } from './PutarSamaExercise.js'
import type { PasanganMeja } from './PutarSamaExercise.js'
import { UjiUkuranRotasiExercise } from './UjiUkuranRotasiExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'

/**
 * Komponen utama kom.C27. Peraga ungated; gerbang MANIP -> DRAG -> NUM
 * (urutan literal korpus; korpus tidak menyebut STRUK di node ini -- V7
 * terpenuhi oleh MANIP + DRAG).
 */
export interface MelingkarExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly nama: readonly string[]
  readonly pasangan: readonly PasanganMeja[]
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#94). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function MelingkarExercise({ id, title, description, nama, pasangan, numPrompt, numTarget, umpanBalikNum, explanation, lang = 'id', peraga, sesudahPeraga }: MelingkarExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [manipBenar, setManipBenar] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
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
          <PeragaPutarMeja label={peraga.label} pemicu={peraga.pemicu} nama={nama} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
        )}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-kelompok-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Meja yang Berputar' : 'Demo: A Turning Table'}</div>
            <PeragaMelingkar nama={nama} lang={lang} />
          </div>
        )}
      </div>

      <div data-section="manip" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Bisa Disamakan dengan Diputar?' : 'Can Rotation Match Them?'}</div>
        <PutarSamaExercise pasangan={pasangan} nama={nama} onBenar={() => setManipBenar(true)} lang={lang} />
      </div>

      {manipBenar && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Seberapa Besar Satu Kelompok? Uji Tuntas' : 'How Big Is One Group? Exhaustive Test'}</div>
          <UjiUkuranRotasiExercise onSelesai={() => setDragSelesai(true)} lang={lang} />
        </div>
      )}

      {dragSelesai && (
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
