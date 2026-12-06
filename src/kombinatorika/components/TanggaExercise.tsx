import { useState } from 'react'
import { PeragaPanjatTangga } from './PeragaPanjatTangga.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import type { IdPotonganTangga } from '../lib/tangga.js'
import { periksaArgumenTangga } from '../lib/tangga.js'
import { PeragaTangga } from './PeragaTangga.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { IsianSymExercise } from './IsianSymExercise.js'
import type { HasilIsianSym } from './IsianSymExercise.js'

/**
 * Komponen utama kom.C29. Gerbang PRED -> STRUK -> SYM -> NUM. Menyimpang
 * dari urutan literal korpus (SYM, STRUK, PRED, NUM) karena korpus sendiri
 * menyebut PRED "sebelum tabelnya dilanjutkan" -- tabel peraga berhenti di
 * n = 5 sampai PRED terjawab -- dan rekursi DITURUNKAN (STRUK) sebelum
 * ditulis (SYM), supaya SYM tidak menjadi menyalin pola tabel.
 */
export interface TanggaExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly predPrompt: string
  readonly umpanBalikPred: (x: number) => string | null
  readonly potongan: readonly PotonganArgumen<IdPotonganTangga>[]
  readonly symPrompt: string
  readonly periksaSym: (input: string) => HasilIsianSym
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

export function TanggaExercise(props: TanggaExerciseProps) {
  const { id, title, description, predPrompt, umpanBalikPred, potongan, symPrompt, periksaSym, numPrompt, numTarget, umpanBalikNum, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [predBenar, setPredBenar] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [symBenar, setSymBenar] = useState(false)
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
          <PeragaPanjatTangga label={peraga.label} pemicu={peraga.pemicu} n={4} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
        )}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-tabel-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Tangga, Daftar, Tabel' : 'Demo: Stairs, List, Table'}</div>
            <PeragaTangga batas={predBenar ? 10 : 5} lang={lang} />
          </div>
        )}
      </div>

      <div data-section="pred" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Tebak Sebelum Tabelnya Lanjut' : 'Guess Before the Table Continues'}</div>
        <PrediksiNumerikExercise prompt={predPrompt} target={13} umpanBalik={umpanBalikPred} onBenar={() => setPredBenar(true)} lang={lang} />
      </div>

      {predBenar && (
        <div data-section="struk" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Turunkan, Jangan Tebak Polanya' : 'Derive, Do Not Guess the Pattern'}</div>
          <ArgumenKelasExercise
            potongan={potongan}
            periksa={periksaArgumenTangga}
            instruksi={lang === 'id' ? 'Susun argumen yang MENURUNKAN hubungan T(n) = T(n−1) + T(n−2) dari pembagian kasus. Tinggalkan potongan yang bukan alasan.' : 'Build the argument that DERIVES the relation T(n) = T(n−1) + T(n−2) from a split into cases. Leave out the pieces that are not reasons.'}
            onSelesai={() => setStrukSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {strukSelesai && (
        <div data-section="sym" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Tulis Hubungannya' : 'Write the Relation'}</div>
          <IsianSymExercise prompt={symPrompt} periksa={periksaSym} placeholder="a + …" onBenar={() => setSymBenar(true)} lang={lang} />
        </div>
      )}

      {symBenar && (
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
