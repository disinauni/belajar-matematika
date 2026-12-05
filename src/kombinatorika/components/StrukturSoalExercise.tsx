import { useState } from 'react'
import type { SituasiPercabangan } from '../lib/percabangan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PilihanStrukturExercise } from './PilihanStrukturExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C05 -- "kapan dikali, kapan ditambah: struktur soal,
 * bukan kata kunci". Nol instrumen NUM di sini (sesuai korpus persis):
 * STRUK (pilihan struktural) -> PG berpasangan (dua soal kata-kata nyaris
 * identik, operasi beda) -> BEBAS (refleksi tanpa grading otomatis).
 */
export interface StrukturSoalExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly situasi: SituasiPercabangan
  readonly pg1Prompt: string
  readonly pg1Opsi: readonly OpsiPG[]
  readonly pg2Prompt: string
  readonly pg2Opsi: readonly OpsiPG[]
  readonly refleksiPrompt: string
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#78), diteruskan ke PilihanStrukturExercise. */
  readonly peraga?: { readonly label: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#80), tampil setelah struktur benar. */
  readonly sesudahPeraga?: readonly string[]
}

export function StrukturSoalExercise({
  id,
  title,
  description,
  situasi,
  pg1Prompt,
  pg1Opsi,
  pg2Prompt,
  pg2Opsi,
  refleksiPrompt,
  hints,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: StrukturSoalExerciseProps) {
  const [strukBenar, setStrukBenar] = useState(false)
  const [pg1Benar, setPg1Benar] = useState(false)
  const [pg2Benar, setPg2Benar] = useState(false)
  const [refleksiSelesai, setRefleksiSelesai] = useState(false)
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
        {refleksiSelesai && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="struk">
        {!peraga && <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{situasi.teks}</p>}
        <PilihanStrukturExercise situasi={situasi} onBenar={() => setStrukBenar(true)} lang={lang} {...(peraga ? { peraga } : {})} />
      </div>

      {hints && hints.length > 0 && !strukBenar && (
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

      {strukBenar && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}

      {strukBenar && (
        <div data-section="pg1" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda' : 'Multiple Choice'} 1/2
          </div>
          <PilihanGandaExercise prompt={pg1Prompt} opsi={pg1Opsi} onBenar={() => setPg1Benar(true)} lang={lang} />
        </div>
      )}

      {pg1Benar && (
        <div data-section="pg2" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda' : 'Multiple Choice'} 2/2
          </div>
          <PilihanGandaExercise prompt={pg2Prompt} opsi={pg2Opsi} onBenar={() => setPg2Benar(true)} lang={lang} />
        </div>
      )}

      {pg2Benar && (
        <div data-section="refleksi" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Refleksi' : 'Reflection'}
          </div>
          <RefleksiBebas prompt={refleksiPrompt} onSelesai={() => setRefleksiSelesai(true)} lang={lang} />
        </div>
      )}

      {refleksiSelesai && explanation && (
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
