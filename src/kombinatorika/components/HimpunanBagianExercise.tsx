import { useState } from 'react'
import { periksaArgumenHB } from '../lib/himpunan-bagian.js'
import type { IdPotonganHB } from '../lib/himpunan-bagian.js'
import { PeragaSaklarBiner } from './PeragaSaklarBiner.js'
import { PeragaGandakanHimpunan } from './PeragaGandakanHimpunan.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { UjiDuaKlaimExercise } from './UjiDuaKlaimExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'

/**
 * Komponen utama kom.C38. Peraga ungated; gerbang STRUK -> DRAG -> NUM.
 * Menyimpang dari urutan literal korpus (DRAG, NUM, STRUK): node ⚠ --
 * 2ⁿ "rumus yang paling mudah dihafal" -- jadi turunannya dari n
 * keputusan biner datang sebelum mesin dan angka.
 */
export interface HimpunanBagianExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly potongan: readonly PotonganArgumen<IdPotonganHB>[]
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#100). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function HimpunanBagianExercise({ id, title, description, potongan, numPrompt, numTarget, umpanBalikNum, explanation, lang = 'id', peraga, sesudahPeraga }: HimpunanBagianExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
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
        {peraga && <PeragaGandakanHimpunan label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-saklar-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Saklar dan Daftar Berkelompok' : 'Demo: Switches and a Grouped List'}</div>
            <PeragaSaklarBiner lang={lang} />
          </div>
        )}
      </div>
      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Turunkan 2ⁿ' : 'Derive 2ⁿ'}</div>
        <ArgumenKelasExercise
          potongan={potongan}
          periksa={periksaArgumenHB}
          instruksi={lang === 'id' ? 'Susun argumen yang MENURUNKAN bahwa banyaknya himpunan bagian dari n benda adalah 2ⁿ. Tinggalkan potongan yang bukan alasan.' : 'Build an argument that DERIVES that the number of subsets of n objects is 2ⁿ. Leave out the pieces that are not reasons.'}
          onSelesai={() => setStrukSelesai(true)}
          lang={lang}
        />
      </div>
      {strukSelesai && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Satu Mesin, Dua Klaim' : 'One Machine, Two Claims'}</div>
          <UjiDuaKlaimExercise onSelesai={() => setDragSelesai(true)} lang={lang} />
        </div>
      )}
      {dragSelesai && (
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
            <div role="note" className="rounded border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200">{explanation}</div>
          )}
        </div>
      )}
    </div>
  )
}
