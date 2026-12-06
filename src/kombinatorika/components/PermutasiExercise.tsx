import { useState } from 'react'
import { PeragaDudukBerurutan } from './PeragaDudukBerurutan.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { PenempatanBerurutan } from './PenempatanBerurutan.js'
import { TurunkanFaktorialExercise } from './TurunkanFaktorialExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { UjiTuntasFaktorialExercise } from './UjiTuntasFaktorialExercise.js'

/**
 * Komponen utama kom.C11 -- "permutasi n objek berbeda = n!". Korpus
 * eksplisit: "Satu tombol kalkulator menguasai node ini sepenuhnya;
 * instrumen yang membedakan adalah STRUK, bukan NUM." Urutan gerbang
 * STRUK -> NUM -> DRAG (BUKAN urutan literal penyebutan korpus
 * "NUM,STRUK,DRAG") -- mengikuti presedan LANGSUNG PembatasanExercise.tsx
 * (kom.C07), yang menaruh STRUK pertama untuk alasan yang PERSIS SAMA.
 * Urutan penyebutan korpus adalah urutan dokumentasi, bukan urutan
 * interaksi wajib.
 */
export interface PermutasiExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly strukN: number
  readonly strukSeed?: number
  readonly numPrompt: string
  readonly numTarget: number
  readonly dragN: number
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#88). Tanpa prop ini peraga lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function PermutasiExercise({
  id,
  title,
  description,
  strukN,
  strukSeed = 1,
  numPrompt,
  numTarget,
  dragN,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: PermutasiExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [dragBenar, setDragBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  return (
    <div
      className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
      data-exercise-id={id}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {dragBenar && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga ? (
          <>
            <PeragaDudukBerurutan
              label={peraga.label}
              pemicu={peraga.pemicu}
              nama={['Ana', 'Budi', 'Cinta', 'Dedi']}
              r={4}
              opsiTebakan={peraga.opsiTebakan}
              onDicoba={() => setPeragaDicoba(true)}
              lang={lang}
            />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {lang === 'id' ? 'Peraga: Penempatan Berurutan' : 'Demo: Sequential Placement'}
            </div>
            <PenempatanBerurutan lang={lang} />
          </>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Turunkan Sendiri' : 'Derive It Yourself'}
        </div>
        <TurunkanFaktorialExercise n={strukN} seed={strukSeed} onSelesai={() => setStrukSelesai(true)} lang={lang} />
      </div>

      {strukSelesai && (
        <div data-section="num" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Prediksi' : 'Predict'}
          </div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}

      {numBenar && (
        <div data-section="drag" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Uji Tuntas' : 'Exhaustive Test'}
          </div>
          <UjiTuntasFaktorialExercise n={dragN} onBenar={() => setDragBenar(true)} lang={lang} />
        </div>
      )}

      {dragBenar && explanation && (
        <div data-section="explanation" className="mt-3">
          {!showExplanation ? (
            <button
              type="button"
              onClick={() => setShowExplanation(true)}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id' ? 'Lihat Penjelasan' : 'Show Explanation'}
            </button>
          ) : (
            <div
              role="note"
              className="rounded border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
            >
              {explanation}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
