import { useState } from 'react'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { IsianSymExercise } from './IsianSymExercise.js'
import type { HasilIsianSym } from './IsianSymExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { PeragaDuaBukti } from './PeragaDuaBukti.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { periksaArgumenPascal } from '../lib/pascal.js'
import type { IdPotonganPascal } from '../lib/pascal.js'
import { periksaBuktiAljabar } from '../lib/dua-bukti.js'
import type { IdLangkahAljabar } from '../lib/dua-bukti.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Komponen utama kom.C21. Korpus: "dua kolom bukti bersanding untuk
 * identitas yang sama, keduanya bisa disusun siswa dari potongan, dengan
 * penanda 'langkah ini menjawab pertanyaan apa'". Gerbang: STRUK (kedua
 * kolom) -> SYM -> PG (urutan literal korpus; node bukan ⚠). Penanda
 * pertanyaan muncul di bawah tiap kolom setelah kolom itu utuh.
 */
export interface PenandaLangkah<T extends string> {
  readonly id: T
  readonly pertanyaan: string
}

export interface DuaBuktiExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly potonganKombinatorial: readonly PotonganArgumen<IdPotonganPascal>[]
  readonly potonganAljabar: readonly PotonganArgumen<IdLangkahAljabar>[]
  readonly penandaKombinatorial: readonly PenandaLangkah<IdPotonganPascal>[]
  readonly penandaAljabar: readonly PenandaLangkah<IdLangkahAljabar>[]
  readonly symPrompt: string
  readonly periksaSym: (input: string) => HasilIsianSym
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#90). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

function DaftarPenanda<T extends string>({ judul, penanda, potongan }: { judul: string; penanda: readonly PenandaLangkah<T>[]; potongan: readonly PotonganArgumen<T>[] }) {
  return (
    <div data-penanda={judul} className="mt-2 rounded border border-indigo-200 bg-indigo-50/50 p-2 text-xs dark:border-indigo-800 dark:bg-indigo-900/10">
      <ol className="list-decimal space-y-1 pl-4">
        {penanda.map((p) => (
          <li key={p.id} className="text-slate-700 dark:text-slate-200">
            <span>{potongan.find((x) => x.id === p.id)?.teks}</span>
            <span className="ml-1 rounded bg-indigo-100 px-1 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200">↳ {p.pertanyaan}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function DuaBuktiExercise(props: DuaBuktiExerciseProps) {
  const { id, title, description, potonganKombinatorial, potonganAljabar, penandaKombinatorial, penandaAljabar, symPrompt, periksaSym, pgPrompt, pgOpsi, explanation, lang = 'id', peraga, sesudahPeraga } = props
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [kombSelesai, setKombSelesai] = useState(false)
  const [aljSelesai, setAljSelesai] = useState(false)
  const [symBenar, setSymBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'
  const strukSelesai = kombSelesai && aljSelesai

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {pgBenar && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      {peraga && (
        <div data-section="peraga" className="mb-4">
          <PeragaDuaBukti
            label={peraga.label}
            pemicu={peraga.pemicu}
            nama={['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka']}
            kAwal={2}
            onDicoba={() => setPeragaDicoba(true)}
            lang={lang}
          />
          {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        </div>
      )}

      <div data-section="struk" className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div data-kolom="kombinatorial">
          <div className={label}>{lang === 'id' ? 'Bukti Kombinatorial' : 'Combinatorial Proof'}</div>
          <ArgumenKelasExercise
            potongan={potonganKombinatorial}
            periksa={periksaArgumenPascal}
            seed={3}
            instruksi={lang === 'id' ? 'Susun bukti dengan mencacah satu himpunan.' : 'Build the proof by counting one set.'}
            onSelesai={() => setKombSelesai(true)}
            lang={lang}
          />
          {kombSelesai && <DaftarPenanda judul="kombinatorial" penanda={penandaKombinatorial} potongan={potonganKombinatorial} />}
        </div>
        <div data-kolom="aljabar">
          <div className={label}>{lang === 'id' ? 'Bukti Aljabar' : 'Algebraic Proof'}</div>
          <ArgumenKelasExercise
            potongan={potonganAljabar}
            periksa={periksaBuktiAljabar}
            seed={5}
            instruksi={lang === 'id' ? 'Susun bukti dengan mengolah rumus faktorialnya.' : 'Build the proof by working the factorial formula.'}
            onSelesai={() => setAljSelesai(true)}
            lang={lang}
          />
          {aljSelesai && <DaftarPenanda judul="aljabar" penanda={penandaAljabar} potongan={potonganAljabar} />}
        </div>
      </div>

      {strukSelesai && (
        <div data-section="sym" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Tulis Langkah Aljabarnya' : 'Write the Algebra Step'}</div>
          <IsianSymExercise prompt={symPrompt} periksa={periksaSym} placeholder="(…)/(k!(n-k)!)" onBenar={() => setSymBenar(true)} lang={lang} />
        </div>
      )}

      {symBenar && (
        <div data-section="pg" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Menjelaskan atau Memastikan?' : 'Explaining or Ensuring?'}</div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && explanation && (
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
