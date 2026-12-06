import { useState } from 'react'
import type { PasanganIdentitas } from '../lib/identitas.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { IdentitasDaftar } from './IdentitasDaftar.js'
import { CocokIdentitasExercise } from './CocokIdentitasExercise.js'
import { CabutNamaExercise } from './CabutNamaExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C09 -- "objek dapat dibedakan vs tidak dapat
 * dibedakan". Nol PRED/NUM/STRUK/DRAG/BEBAS, HANYA COCOK/MANIP/PG sesuai
 * literal instrumen korpus. Peraga ungated (tak ada PRED untuk digerbangi),
 * lalu COCOK -> MANIP -> PG-1 -> PG-2 -> explanation, mengikuti urutan
 * literal instrumen korpus ("COCOK, MANIP, PG").
 *
 * PG memakai ulang PilihanGandaExercise DUA KALI (persis presedan C08),
 * bukan komponen baru -- "PG berpasangan" korpus adalah dua soal PG biasa
 * dengan setup fisik sama, keputusan identitas beda.
 */
export interface IdentitasExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly cocokPasangan: readonly PasanganIdentitas[]
  readonly pg1Prompt: string
  readonly pg1Opsi: readonly OpsiPG[]
  readonly pg2Prompt: string
  readonly pg2Opsi: readonly OpsiPG[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  readonly sesudahPeraga?: readonly string[]
}

export function IdentitasExercise({
  id,
  title,
  description,
  cocokPasangan,
  pg1Prompt,
  pg1Opsi,
  pg2Prompt,
  pg2Opsi,
  explanation,
  lang = 'id',
  sesudahPeraga,
}: IdentitasExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [cocokSelesai, setCocokSelesai] = useState(false)
  const [manipBenar, setManipBenar] = useState(false)
  const [pg1Benar, setPg1Benar] = useState(false)
  const [pg2Benar, setPg2Benar] = useState(false)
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
        {pg2Benar && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        <IdentitasDaftar onDicoba={() => setPeragaDicoba(true)} lang={lang} />
        {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
      </div>

      <div data-section="cocok" className="mt-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Cocokkan' : 'Match'}
        </div>
        <CocokIdentitasExercise pasangan={cocokPasangan} onSelesai={() => setCocokSelesai(true)} lang={lang} />
      </div>

      {cocokSelesai && (
        <div data-section="manip" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Cabut Nama' : 'Strip Names'}
          </div>
          <CabutNamaExercise onBenar={() => setManipBenar(true)} lang={lang} />
        </div>
      )}

      {manipBenar && (
        <div data-section="pg1" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda (1)' : 'Multiple Choice (1)'}
          </div>
          <PilihanGandaExercise prompt={pg1Prompt} opsi={pg1Opsi} onBenar={() => setPg1Benar(true)} lang={lang} />
        </div>
      )}

      {pg1Benar && (
        <div data-section="pg2" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda (2)' : 'Multiple Choice (2)'}
          </div>
          <PilihanGandaExercise prompt={pg2Prompt} opsi={pg2Opsi} onBenar={() => setPg2Benar(true)} lang={lang} />
        </div>
      )}

      {pg2Benar && explanation && (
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
