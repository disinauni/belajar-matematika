import { useState } from 'react'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PeragaKunciIdentitas } from './PeragaKunciIdentitas.js'
import { PeragaUrutKePasangan } from './PeragaUrutKePasangan.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { StrukIdentitasExercise } from './StrukIdentitasExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'

/** Komponen utama kom.C35. Peraga ungated; gerbang STRUK -> PG -> BEBAS (urutan literal korpus). */
export interface KunciIdentitasExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly bebasPrompt: string
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#98). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function KunciIdentitasExercise({ id, title, description, pgPrompt, pgOpsi, bebasPrompt, explanation, lang = 'id', peraga, sesudahPeraga }: KunciIdentitasExerciseProps) {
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
        {peraga && <PeragaUrutKePasangan label={peraga.label} pemicu={peraga.pemicu} onDicoba={() => setPeragaDicoba(true)} lang={lang} />}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-kunci-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Satu Keputusan, Dua Tempat' : 'Demo: One Decision, Two Places'}</div>
            <PeragaKunciIdentitas lang={lang} />
          </div>
        )}
      </div>
      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Nyatakan Keputusanmu' : 'State Your Decision'}</div>
        <StrukIdentitasExercise onSelesai={() => setStrukSelesai(true)} lang={lang} />
      </div>
      {strukSelesai && (
        <div data-section="pg" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Dua Penyelesaian' : 'Two Solutions'}</div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}
      {pgBenar && (
        <div data-section="bebas" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Jelaskan dengan Kata-katamu' : 'Explain in Your Own Words'}</div>
          <RefleksiBebas prompt={bebasPrompt} onSelesai={() => setBebasSelesai(true)} lang={lang} />
        </div>
      )}
      {bebasSelesai && explanation && (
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
