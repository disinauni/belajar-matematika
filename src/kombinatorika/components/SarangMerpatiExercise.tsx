import { useState } from 'react'
import { PeragaMerpati } from './PeragaMerpati.js'
import { PeragaTaruhMerpati } from './PeragaTaruhMerpati.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'
import { periksaArgumenMerpati } from '../lib/merpati.js'
import type { IdPotonganMerpati } from '../lib/merpati.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Komponen utama kom.C24. Peraga ungated; gerbang STRUK -> PG -> BEBAS ->
 * penjelasan (urutan literal korpus). Badge "Lengkap" setelah BEBAS
 * dikirim (sah_dengan_utang, tak dinilai otomatis -- presedan C14/C17-C19).
 */
export interface SarangMerpatiExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly potongan: readonly PotonganArgumen<IdPotonganMerpati>[]
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly bebasPrompt: string
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#92). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function SarangMerpatiExercise({ id, title, description, potongan, pgPrompt, pgOpsi, bebasPrompt, explanation, lang = 'id', peraga, sesudahPeraga }: SarangMerpatiExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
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
          <PeragaTaruhMerpati label={peraga.label} pemicu={peraga.pemicu} merpati={7} sarang={6} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
        )}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-mesin-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Mesin yang Hanya Bisa Menyangkal' : 'Demo: A Machine That Can Only Refute'}</div>
            <PeragaMerpati lang={lang} />
          </div>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Susun Argumen Ingkarannya' : 'Build the Argument by Contradiction'}</div>
        <ArgumenKelasExercise
          potongan={potongan}
          periksa={periksaArgumenMerpati}
          instruksi={
            lang === 'id'
              ? 'Buktikan: kalau n + 1 merpati masuk ke n sarang, ada sarang berisi minimal 2 merpati. Mulai dari mengandaikan kebalikannya. Tinggalkan potongan yang bukan alasan.'
              : 'Prove: if n + 1 pigeons go into n holes, some hole has at least 2. Start by assuming the opposite. Leave out pieces that are not reasons.'
          }
          onSelesai={() => setStrukSelesai(true)}
          lang={lang}
        />
      </div>

      {strukSelesai && (
        <div data-section="pg" className="mt-4">
          <div className={label}>{lang === 'id' ? '"Ada" atau "yang mana"?' : '"Some" or "which"?'}</div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && (
        <div data-section="bebas" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Temukan Merpati dan Sarangnya' : 'Find the Pigeons and the Holes'}</div>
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
