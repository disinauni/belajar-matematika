import { useState } from 'react'
import { PeragaGambarJalur } from './PeragaGambarJalur.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import type { TripelSimetri } from '../lib/simetri.js'
import { PeragaGrid } from './PeragaGrid.js'
import { GambarKataExercise } from './GambarKataExercise.js'
import { UjiPasanganGridExercise } from './UjiPasanganGridExercise.js'
import { CocokTripelExercise } from './CocokTripelExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'

/**
 * Komponen utama kom.C30. Peraga ungated; gerbang MANIP -> DRAG -> COCOK
 * -> NUM (urutan literal korpus; korpus tidak menyebut STRUK -- V7 node ⚠
 * dipenuhi MANIP + DRAG + COCOK).
 */
export interface GridExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly m: number
  readonly n: number
  readonly kataManip: string
  readonly tripel: readonly TripelSimetri[]
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#96). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function GridExercise(props: GridExerciseProps) {
  const { id, title, description, m, n, kataManip, tripel, numPrompt, numTarget, umpanBalikNum, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [manipBenar, setManipBenar] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
  const [cocokSelesai, setCocokSelesai] = useState(false)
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
          <PeragaGambarJalur label={peraga.label} pemicu={peraga.pemicu} m={m} n={n} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
        )}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-grid-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Jalur dan Katanya' : 'Demo: The Path and Its Word'}</div>
            <PeragaGrid m={m} n={n} lang={lang} />
          </div>
        )}
      </div>

      <div data-section="manip" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Dari Kata ke Gambar' : 'From Word to Picture'}</div>
        <GambarKataExercise m={m} n={n} target={kataManip} onBenar={() => setManipBenar(true)} lang={lang} />
      </div>

      {manipBenar && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Pemasangan, Diuji Tuntas' : 'The Pairing, Tested Exhaustively'}</div>
          <UjiPasanganGridExercise onSelesai={() => setDragSelesai(true)} lang={lang} />
        </div>
      )}

      {dragSelesai && (
        <div data-section="cocok" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Titik, Kata, Pascal' : 'Point, Word, Pascal'}</div>
          <CocokTripelExercise
            tripel={tripel}
            judulKolom={lang === 'id' ? ['Jalur ke titik', 'Kata', 'Segitiga Pascal'] : ['Paths to point', 'Word', 'Pascal']}
            katexKolom={[false, false, false]}
            instruksi={lang === 'id' ? 'Pasangkan titik tujuan, jenis katanya, dan entri segitiga Pascal yang mencacahnya. Hati-hati: dua titik punya cacah yang sama.' : 'Match each endpoint with its type of word and the entry of Pascal\'s triangle that counts it. Careful: two points have the same count.'}
            onSelesai={() => setCocokSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {cocokSelesai && (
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
