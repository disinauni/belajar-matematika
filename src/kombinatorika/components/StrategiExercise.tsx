import { useState } from 'react'
import type { IdPotonganJalur } from '../lib/strategi.js'
import { periksaSusunJalur } from '../lib/strategi.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PapanStrategi } from './PapanStrategi.js'
import { PeragaPilihJalur } from './PeragaPilihJalur.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import type { KolomJalur } from './PapanStrategi.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { PrediksiJalurExercise } from './PrediksiJalurExercise.js'

/**
 * Komponen utama kom.C28. Peraga (papan tiga jalur) ungated; gerbang
 * STRUK -> PG -> PRED (urutan literal korpus).
 */
export interface StrategiExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly papan: readonly KolomJalur[]
  readonly potongan: readonly PotonganArgumen<IdPotonganJalur>[]
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly predPrompt: string
  readonly predJalur: readonly KolomJalur[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#94). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function StrategiExercise(props: StrategiExerciseProps) {
  const { id, title, description, papan, potongan, pgPrompt, pgOpsi, predPrompt, predJalur, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [predSelesai, setPredSelesai] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {predSelesai && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga ? (
          <>
            <PeragaPilihJalur label={peraga.label} pemicu={peraga.pemicu} jalur={papan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Satu Soal, Tiga Jalur' : 'Demo: One Problem, Three Paths'}</div>
            <PapanStrategi jalur={papan} lang={lang} />
          </>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Pilih dan Susun Satu Jalur' : 'Choose and Build One Path'}</div>
        <ArgumenKelasExercise
          potongan={potongan}
          periksa={periksaSusunJalur}
          instruksi={lang === 'id' ? 'Pilih SATU jalur untuk soal kode 4 digit dengan minimal satu angka 7, lalu susun langkah-langkahnya. Bank berisi langkah dari ketiga jalur — jangan dicampur.' : 'Choose ONE path for the problem of 4-digit codes with at least one 7, then build its steps. The bank holds steps from all three paths — do not mix them.'}
          pesan={lang === 'id' ? { 'ada-pengecoh': 'Langkah dari dua jalur berbeda tercampur. Satu jalur harus utuh dengan alasannya sendiri.', kurang: 'Jalurnya belum lengkap — ada langkah yang hilang.', 'urutan-salah': 'Langkahnya dari satu jalur, tapi ada yang muncul sebelum langkah yang ia butuhkan.' } : { 'ada-pengecoh': 'Steps from two different paths are mixed. One path has to be whole, with its own reasons.', kurang: 'The path is not complete yet — a step is missing.', 'urutan-salah': 'The steps come from one path, but one of them appears before a step it needs.' }}
          onSelesai={() => setStrukSelesai(true)}
          lang={lang}
        />
      </div>

      {strukSelesai && (
        <div data-section="pg" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Jalur Termurah' : 'The Cheapest Path'}</div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && (
        <div data-section="pred" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Tebak Dulu, Lalu Jalankan' : 'Guess First, Then Run'}</div>
          <PrediksiJalurExercise prompt={predPrompt} jalur={predJalur} kunci="panjang" onSelesai={() => setPredSelesai(true)} lang={lang} />
        </div>
      )}

      {predSelesai && explanation && (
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
