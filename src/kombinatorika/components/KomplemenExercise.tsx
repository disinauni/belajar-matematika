import { useState } from 'react'
import type { KriteriaDadu } from '../lib/komplemen.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { BatangKomplemen } from './BatangKomplemen.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { PeragaPersegiDadu } from './PeragaPersegiDadu.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C08 -- "mencacah lewat komplemen ('paling sedikit
 * satu')". Node paling sederhana dalam rantai sejauh ini: nol pohon, nol
 * MANIP/STRUK, cuma PRED/NUM/PG persis daftar instrumen literal korpus.
 *
 * PRED di sini BUKAN numerik (beda dari PRED-C03/C04/C06 yang selalu jadi
 * NUM) -- ia pilihan kualitatif 2-opsi ("bagian mana yang lebih kecil"),
 * mekanis IDENTIK dengan PG. Dipakai ulang PilihanGandaExercise untuk
 * KEDUANYA -- label seksi ("Prediksi" vs "Pilihan Ganda") murni ekstern,
 * ditentukan di sini lewat wrapper div, komponennya sendiri nol asumsi
 * framing "kuis".
 */
export interface KomplemenExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly kriteriaUtama: KriteriaDadu
  readonly banyakLemparanMaks?: number
  readonly predPrompt: string
  readonly predOpsi: readonly OpsiPG[]
  readonly numPrompt: string
  readonly numTarget: number
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /**
   * Panggung peraga (#84): persegi seluruh hasil lemparan menggantikan
   * prediksi pilihan ganda. Batang komplemen terbuka setelah persegi
   * diwarnai. Tanpa prop ini alur lama tetap.
   */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#84), tampil setelah peraga selesai. */
  readonly sesudahPeraga?: readonly string[]
}

export function KomplemenExercise({
  id,
  title,
  description,
  kriteriaUtama,
  banyakLemparanMaks,
  predPrompt,
  predOpsi,
  numPrompt,
  numTarget,
  pgPrompt,
  pgOpsi,
  hints,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: KomplemenExerciseProps) {
  const [prediksiBenar, setPrediksiBenar] = useState(false)
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const terbuka = peraga ? peragaDicoba : prediksiBenar
  const [numBenar, setNumBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [hintIndex, setHintIndex] = useState(-1)
  const [showExplanation, setShowExplanation] = useState(false)

  const showNextHint = () => {
    if (hints && hintIndex < hints.length - 1) setHintIndex((prev) => prev + 1)
  }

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

      {peraga ? (
        <div data-section="panggung">
          <PeragaPersegiDadu
            label={peraga.label}
            pemicu={peraga.pemicu}
            sisiDadu={kriteriaUtama.sisiDadu}
            banyakLemparan={kriteriaUtama.banyakLemparan}
            onDicoba={() => setPeragaDicoba(true)}
            lang={lang}
          />
          {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        </div>
      ) : (
      <div data-section="prediksi">
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Prediksi' : 'Predict'}
        </div>
        <PilihanGandaExercise prompt={predPrompt} opsi={predOpsi} onBenar={() => setPrediksiBenar(true)} lang={lang} />
      </div>
      )}

      {hints && hints.length > 0 && !terbuka && (
        <div className="mt-4">
          {hintIndex >= 0 && (
            <div className="mb-2 space-y-2">
              {hints.slice(0, hintIndex + 1).map((hint, i) => (
                <div
                  key={i}
                  className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200"
                >
                  <strong>{lang === 'id' ? 'Petunjuk' : 'Hint'} {i + 1}:</strong> {hint}
                </div>
              ))}
            </div>
          )}
          {hintIndex < hints.length - 1 && (
            <button
              type="button"
              onClick={showNextHint}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id'
                ? `Tampilkan Petunjuk (${hintIndex + 2}/${hints.length})`
                : `Show Hint (${hintIndex + 2}/${hints.length})`}
            </button>
          )}
        </div>
      )}

      {terbuka && (
        <div data-section="peraga" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Batang Komplemen' : 'Complement Bar'}
          </div>
          <BatangKomplemen
            sisiDadu={kriteriaUtama.sisiDadu}
            banyakSisiDicari={kriteriaUtama.banyakSisiDicari}
            banyakLemparanAwal={kriteriaUtama.banyakLemparan}
            {...(banyakLemparanMaks !== undefined ? { banyakLemparanMaks } : {})}
            lang={lang}
          />
        </div>
      )}

      {terbuka && (
        <div data-section="num" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Prediksi Angka' : 'Numeric Prediction'}
          </div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}

      {numBenar && (
        <div data-section="pg" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda' : 'Multiple Choice'}
          </div>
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
