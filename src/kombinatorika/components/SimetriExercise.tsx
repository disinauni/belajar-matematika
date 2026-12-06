import { useState } from 'react'
import { PeragaIkutTinggal } from './PeragaIkutTinggal.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { DaftarBerpasangan } from './DaftarBerpasangan.js'
import { UjiSimetriExercise } from './UjiSimetriExercise.js'
import { CocokTripelExercise } from './CocokTripelExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import type { TripelSimetri } from '../lib/simetri.js'

/**
 * Komponen utama kom.C15. Gerbang: peraga (ungated) -> DRAG -> COCOK ->
 * PG -> penjelasan (urutan literal korpus).
 */
export interface SimetriExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly namaPeraga: readonly string[]
  readonly kPeragaAwal: number
  readonly tripel: readonly TripelSimetri[]
  readonly cocokSeed?: number
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#88). Tanpa prop ini peraga lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function SimetriExercise({
  id,
  title,
  description,
  namaPeraga,
  kPeragaAwal,
  tripel,
  cocokSeed = 1,
  pgPrompt,
  pgOpsi,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: SimetriExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
  const [cocokSelesai, setCocokSelesai] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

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
        {pgBenar && (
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
            <PeragaIkutTinggal
              label={peraga.label}
              pemicu={peraga.pemicu}
              nama={namaPeraga}
              kAwal={kPeragaAwal}
              opsiTebakan={peraga.opsiTebakan}
              onDicoba={() => setPeragaDicoba(true)}
              lang={lang}
            />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Yang Ikut dan Yang Tinggal' : 'Demo: Going and Staying'}</div>
            <DaftarBerpasangan nama={namaPeraga} kAwal={kPeragaAwal} lang={lang} />
          </>
        )}
      </div>

      <div data-section="drag" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Uji Tuntas Dua Klaim' : 'Exhaustive Test of Two Claims'}</div>
        <UjiSimetriExercise onSelesai={() => setDragSelesai(true)} lang={lang} />
      </div>

      {dragSelesai && (
        <div data-section="cocok" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Cocokkan' : 'Match'}</div>
          <CocokTripelExercise tripel={tripel} seed={cocokSeed} onSelesai={() => setCocokSelesai(true)} lang={lang} />
        </div>
      )}

      {cocokSelesai && (
        <div data-section="pg" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Pilihan Ganda' : 'Multiple Choice'}</div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && explanation && (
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
