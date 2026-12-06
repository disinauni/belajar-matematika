import { useState } from 'react'
import { PeragaTanggaTurun } from './PeragaTanggaTurun.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { TanggaRekursif } from './TanggaRekursif.js'
import { TurunkanBasisExercise } from './TurunkanBasisExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { UjiRelasiRekursifExercise } from './UjiRelasiRekursifExercise.js'

/**
 * Komponen utama kom.C12 -- "faktorial sebagai definisi rekursif; 0!=1
 * sebagai konsekuensi". Nol PRED/NUM/COCOK/MANIP, HANYA STRUK/PG/DRAG
 * sesuai literal instrumen korpus. Urutan gerbang mengikuti urutan literal
 * penyebutan korpus ("STRUK, PG, DRAG") -- BEDA dari kom.C07/C11 yang
 * punya caveat eksplisit korpus ("instrumen pembeda BUKAN X") yang memaksa
 * reorder; C12 nol caveat semacam itu, jadi nol alasan menyimpang dari
 * urutan penyebutan.
 */
export interface DefinisiRekursifExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly strukSeed?: number
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#88). Tanpa prop ini peraga lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function DefinisiRekursifExercise({
  id,
  title,
  description,
  strukSeed = 1,
  pgPrompt,
  pgOpsi,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: DefinisiRekursifExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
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
            <PeragaTanggaTurun label={peraga.label} pemicu={peraga.pemicu} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {lang === 'id' ? 'Peraga: Tangga Rekursif' : 'Demo: Recursive Staircase'}
            </div>
            <TanggaRekursif lang={lang} />
          </>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Turunkan Basisnya' : 'Derive the Base Case'}
        </div>
        <TurunkanBasisExercise seed={strukSeed} onSelesai={() => setStrukSelesai(true)} lang={lang} />
      </div>

      {strukSelesai && (
        <div data-section="pg" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda' : 'Multiple Choice'}
          </div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && (
        <div data-section="drag" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Uji Tuntas' : 'Exhaustive Test'}
          </div>
          <UjiRelasiRekursifExercise onBenar={() => setDragBenar(true)} lang={lang} />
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
