import { useState } from 'react'
import { PeragaDudukBerurutan } from './PeragaDudukBerurutan.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { PenempatanBerurutan } from './PenempatanBerurutan.js'
import { FaktorTurunExercise } from './FaktorTurunExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Komponen utama kom.C13 -- "permutasi r dari n". Gerbang STRUK -> NUM ->
 * PG (presedan C07/C11: STRUK duluan pada node ⚠ yang bisa dilewati
 * kalkulator). Peraga ungated dengan stepper r (1..n); mengganti r
 * me-remount peraga lewat `key` supaya kursi yang sudah terisi tidak
 * nyangkut di barisan dengan panjang baru.
 */
export interface PermutasiRExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly namaPeraga: readonly string[]
  readonly rPeragaAwal: number
  readonly strukN: number
  readonly strukR: number
  readonly strukSeed?: number
  readonly numPrompt: string
  readonly numTarget: number
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#88). Tanpa prop ini peraga lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function PermutasiRExercise({
  id,
  title,
  description,
  namaPeraga,
  rPeragaAwal,
  strukN,
  strukR,
  strukSeed = 1,
  numPrompt,
  numTarget,
  pgPrompt,
  pgOpsi,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: PermutasiRExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const n = namaPeraga.length
  const [r, setR] = useState(rPeragaAwal)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'
  const stepBtn =
    'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700'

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
            <PeragaDudukBerurutan
              label={peraga.label}
              pemicu={peraga.pemicu}
              nama={namaPeraga}
              r={rPeragaAwal}
              opsiTebakan={peraga.opsiTebakan}
              tampilkanBentukFaktorial
              bisaUbahR
              onDicoba={() => setPeragaDicoba(true)}
              lang={lang}
            />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: r Kursi dari n Orang' : 'Demo: r Seats for n People'}</div>
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <span>{lang === 'id' ? `${n} orang, kursi:` : `${n} people, seats:`}</span>
              <button type="button" data-r-kurang className={stepBtn} disabled={r <= 1} onClick={() => setR((v) => Math.max(1, v - 1))}>
                −
              </button>
              <span data-r-peraga={r} className="w-6 text-center font-semibold">
                {r}
              </span>
              <button type="button" data-r-tambah className={stepBtn} disabled={r >= n} onClick={() => setR((v) => Math.min(n, v + 1))}>
                +
              </button>
            </div>
            <PenempatanBerurutan key={r} nama={namaPeraga} r={r} tampilkanBentukFaktorial lang={lang} />
          </>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Tulis Sendiri Hasil Kalinya' : 'Write the Product Yourself'}</div>
        <FaktorTurunExercise n={strukN} r={strukR} seed={strukSeed} onSelesai={() => setStrukSelesai(true)} lang={lang} />
      </div>

      {strukSelesai && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Hitung' : 'Compute'}</div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}

      {numBenar && (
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
