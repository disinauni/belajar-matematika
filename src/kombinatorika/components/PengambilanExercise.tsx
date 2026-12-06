import { useState } from 'react'
import type { Pengambilan } from '../lib/pengambilan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PengambilanBola } from './PengambilanBola.js'
import { PeragaAmbilBola } from './PeragaAmbilBola.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { KesetaraanExercise } from './KesetaraanExercise.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C06 -- "pemilihan dengan pengembalian vs tanpa
 * pengembalian". Korpus riset menyebut spesifikasi asli node ini
 * (NUM, PG, MANIP) GAGAL memenuhi aturan validasi V7-nya sendiri (tidak
 * satu pun berkuantifikasi) -- implementasi ini mengikuti perbaikan yang
 * diusulkan korpus sendiri: menambah instrumen DRAG(cakupan:tuntas),
 * digabung ke KesetaraanExercise bersama MANIP.
 */
export interface PengambilanExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly pengambilanUtama: Pengambilan
  readonly numPrompt: string
  readonly numTarget: number
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly kesetaraanK: number
  readonly kesetaraanBatasN: number
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#78): ambil bola sendiri. Tanpa prop ini saklar dan pohon statis lama dipakai. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  readonly sesudahPeraga?: readonly string[]
}

export function PengambilanExercise({
  id,
  title,
  description,
  pengambilanUtama,
  numPrompt,
  numTarget,
  pgPrompt,
  pgOpsi,
  kesetaraanK,
  kesetaraanBatasN,
  hints,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: PengambilanExerciseProps) {
  const [peragaLengkap, setPeragaLengkap] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [kesetaraanSelesai, setKesetaraanSelesai] = useState(false)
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
        {kesetaraanSelesai && (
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
          <PeragaAmbilBola pengambilan={pengambilanUtama} label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} onLengkap={() => setPeragaLengkap(true)} lang={lang} />
        ) : (
          <PengambilanBola pengambilan={pengambilanUtama} lang={lang} />
        )}
        {peragaLengkap && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
      </div>

      {hints && hints.length > 0 && !numBenar && (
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

      <div data-section="num" className="mt-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Prediksi' : 'Predict'}
        </div>
        <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} onBenar={() => setNumBenar(true)} lang={lang} />
      </div>

      {numBenar && (
        <div data-section="pg" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda' : 'Multiple Choice'}
          </div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && (
        <div data-section="kesetaraan" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Cari Kesetaraan' : 'Find Equality'}
          </div>
          <KesetaraanExercise
            k={kesetaraanK}
            batasN={kesetaraanBatasN}
            onSelesai={() => setKesetaraanSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {kesetaraanSelesai && explanation && (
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
