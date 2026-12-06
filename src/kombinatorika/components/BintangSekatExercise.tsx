import { useState } from 'react'
import { keDeret } from '../lib/bintang-sekat.js'
import type { Deret, IdPotonganBintang } from '../lib/bintang-sekat.js'
import { periksaArgumenBintang } from '../lib/bintang-sekat.js'
import { DeretBintangSekat } from './DeretBintangSekat.js'
import { PeragaKoleksiDeret } from './PeragaKoleksiDeret.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { UjiSekatExercise } from './UjiSekatExercise.js'
import { IsianSymExercise } from './IsianSymExercise.js'
import type { HasilIsianSym } from './IsianSymExercise.js'
import { SekatMinimalSatuExercise } from './SekatMinimalSatuExercise.js'

/**
 * Komponen utama kom.C25. Peraga ungated; gerbang STRUK -> DRAG -> SYM ->
 * MANIP (node ⚠: STRUK duluan; sisanya urutan literal korpus).
 */
export interface BintangSekatExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly anak: readonly string[]
  readonly pembagianAwal: readonly number[]
  readonly potongan: readonly PotonganArgumen<IdPotonganBintang>[]
  readonly symPrompt: string
  readonly periksaSym: (input: string) => HasilIsianSym
  readonly anakManip: readonly string[]
  readonly kManip: number
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#94). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function BintangSekatExercise(props: BintangSekatExerciseProps) {
  const { id, title, description, anak, pembagianAwal, potongan, symPrompt, periksaSym, anakManip, kManip, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [deret, setDeret] = useState<Deret>(() => keDeret(pembagianAwal))
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
  const [symBenar, setSymBenar] = useState(false)
  const [manipBenar, setManipBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {manipBenar && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga ? (
          <>
            <PeragaKoleksiDeret
              label={peraga.label}
              pemicu={peraga.pemicu}
              anak={anak}
              permen={pembagianAwal.reduce((a, b) => a + b, 0)}
              opsiTebakan={peraga.opsiTebakan}
              onDicoba={() => setPeragaDicoba(true)}
              lang={lang}
            />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Satu Deret, Satu Pembagian' : 'Demo: One Row, One Distribution'}</div>
            <DeretBintangSekat deret={deret} onChange={setDeret} anak={anak} lang={lang} />
          </>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Mengapa Cacahnya C(n+k−1, k)?' : 'Why Is the Count C(n+k−1, k)?'}</div>
        <ArgumenKelasExercise
          potongan={potongan}
          periksa={periksaArgumenBintang}
          instruksi={lang === 'id' ? 'Susun argumen bahwa cacah pembagian k permen identik ke n anak sama dengan cacah deret bintang & sekat. Tinggalkan potongan yang bukan alasan.' : 'Build the argument that the number of ways to share k identical sweets among n children equals the number of star-and-bar rows. Leave out the pieces that are not reasons.'}
          onSelesai={() => setStrukSelesai(true)}
          lang={lang}
        />
      </div>

      {strukSelesai && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Berapa Sekatnya? Uji Tuntas' : 'How Many Bars? Exhaustive Test'}</div>
          <UjiSekatExercise onSelesai={() => setDragSelesai(true)} lang={lang} />
        </div>
      )}

      {dragSelesai && (
        <div data-section="sym" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Bentuk Umumnya' : 'The General Form'}</div>
          <IsianSymExercise prompt={symPrompt} periksa={periksaSym} placeholder="(n+k-1)!/(…)" onBenar={() => setSymBenar(true)} lang={lang} />
        </div>
      )}

      {symBenar && (
        <div data-section="manip" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Varian Berbatas' : 'A Restricted Variant'}</div>
          <SekatMinimalSatuExercise anak={anakManip} k={kManip} onBenar={() => setManipBenar(true)} lang={lang} />
        </div>
      )}

      {manipBenar && explanation && (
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
