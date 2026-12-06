import { useState } from 'react'
import type { KunciStruk } from '../lib/empat-kasus.js'
import type { TripelSimetri } from '../lib/simetri.js'
import { PeragaEmpatKasus } from './PeragaEmpatKasus.js'
import { PeragaKumpulPenempatan } from './PeragaKumpulPenempatan.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { UrutanBerpikirExercise } from './UrutanBerpikirExercise.js'
import type { OpsiLangkah } from './UrutanBerpikirExercise.js'
import { CocokTripelExercise } from './CocokTripelExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'

/**
 * Komponen utama kom.C26. Peraga ungated; gerbang STRUK -> COCOK -> NUM
 * -> BEBAS (node ⚠: STRUK duluan; sisanya urutan literal korpus). Badge
 * setelah BEBAS dikirim (sah_dengan_utang, tak dinilai).
 */
export interface EmpatKasusExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly situasiStruk: string
  readonly langkahStruk: readonly OpsiLangkah[]
  readonly kunciStruk: KunciStruk
  readonly tripel: readonly TripelSimetri[]
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly bebasPrompt: string
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#94). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function EmpatKasusExercise(props: EmpatKasusExerciseProps) {
  const { id, title, description, situasiStruk, langkahStruk, kunciStruk, tripel, numPrompt, numTarget, umpanBalikNum, bebasPrompt, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [cocokSelesai, setCocokSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [bebasSelesai, setBebasSelesai] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {bebasSelesai && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga && (
          <PeragaKumpulPenempatan label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
        )}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-matriks-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Matriks yang Hidup' : 'Demo: A Living Matrix'}</div>
            <PeragaEmpatKasus lang={lang} />
          </div>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Dua Pertanyaan Dulu, Rumus Belakangan' : 'Two Questions First, Formula Last'}</div>
        <UrutanBerpikirExercise situasi={situasiStruk} langkah={langkahStruk} kunci={kunciStruk} onSelesai={() => setStrukSelesai(true)} lang={lang} />
      </div>

      {strukSelesai && (
        <div data-section="cocok" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Situasi, Sel, Rumus' : 'Situation, Cell, Formula'}</div>
          <CocokTripelExercise
            tripel={tripel}
            judulKolom={lang === 'id' ? ['Situasi', 'Sel matriks', 'Cacah'] : ['Situation', 'Matrix cell', 'Count']}
            katexKolom={[false, false, false]}
            instruksi={lang === 'id' ? 'Pasangkan tiap situasi dengan sel matriksnya dan cara mencacahnya.' : 'Match each situation with its matrix cell and its count.'}
            onSelesai={() => setCocokSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {cocokSelesai && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Hitung' : 'Compute'}</div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} umpanBalik={umpanBalikNum} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}

      {numBenar && (
        <div data-section="bebas" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Benarkan Penempatannya' : 'Justify the Placement'}</div>
          <RefleksiBebas prompt={bebasPrompt} ambangKarakter={30} onSelesai={() => setBebasSelesai(true)} lang={lang} />
        </div>
      )}

      {bebasSelesai && explanation && (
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
