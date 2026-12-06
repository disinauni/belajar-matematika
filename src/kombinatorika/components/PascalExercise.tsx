import { useCallback, useState } from 'react'
import { SegitigaPascal } from './SegitigaPascal.js'
import { PeragaBelahPascal } from './PeragaBelahPascal.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { UjiBelahExercise } from './UjiBelahExercise.js'
import type { OpsiKriteria } from './UjiBelahExercise.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { periksaArgumenPascal, periksaNumPascal } from '../lib/pascal.js'
import { hitungKombinasi } from '../lib/kelas-susunan.js'
import type { IdPotonganPascal } from '../lib/pascal.js'

/**
 * Komponen utama kom.C20. Peraga ungated; gerbang STRUK -> DRAG -> NUM
 * (urutan literal korpus; node bukan ⚠). Tak ada BEBAS di node ini.
 */
export interface PascalExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly nama: readonly string[]
  readonly potongan: readonly PotonganArgumen<IdPotonganPascal>[]
  readonly kriteria: readonly OpsiKriteria[]
  readonly numPrompt: string
  readonly numN: number
  readonly numK: number
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#90). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function PascalExercise({ id, title, description, nama, potongan, kriteria, numPrompt, numN, numK, explanation, lang = 'id', peraga, sesudahPeraga }: PascalExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  const umpanBalik = useCallback(
    (x: number) =>
      periksaNumPascal(x, numN, numK) === 'indeks-mulai-satu'
        ? lang === 'id'
          ? 'Itu entri tetangga dari yang ditanyakan — baris atau posisinya bergeser satu. Ingat: baris dan posisi dihitung mulai 0.'
          : 'That is a neighbouring entry — the row or position is off by one. Remember: rows and positions count from 0.'
        : null,
    [numN, numK, lang],
  )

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
          <PeragaBelahPascal
            label={peraga.label}
            pemicu={peraga.pemicu}
            nama={nama.slice(0, 5)}
            k={2}
            opsiTebakan={peraga.opsiTebakan}
            onDicoba={() => setPeragaDicoba(true)}
            lang={lang}
          />
        )}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-segitiga-pascal>
            <div className={label}>{lang === 'id' ? 'Peraga: Segitiga yang Bisa Dibuka' : 'Demo: A Triangle You Can Open'}</div>
            <SegitigaPascal nama={nama} lang={lang} {...(peraga ? { pilihAwal: [5, 2] as const } : {})} />
          </div>
        )}
      </div>

      <div data-section="struk" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Susun Buktinya, Langkah demi Langkah' : 'Build the Proof, Step by Step'}</div>
        <ArgumenKelasExercise
          potongan={potongan}
          periksa={periksaArgumenPascal}
          instruksi={
            lang === 'id'
              ? 'Susun bukti C(n,k) = C(n−1,k−1) + C(n−1,k). Setiap potongan adalah satu langkah beserta alasannya — tinggalkan yang bukan alasan.'
              : 'Build the proof of C(n,k) = C(n−1,k−1) + C(n−1,k). Each piece is one step with its reason — leave out any that is not a reason.'
          }
          onSelesai={() => setStrukSelesai(true)}
          lang={lang}
        />
      </div>

      {strukSelesai && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Uji Cara Membelahnya' : 'Test the Split'}</div>
          <UjiBelahExercise kriteria={kriteria} onSelesai={() => setDragSelesai(true)} lang={lang} />
        </div>
      )}

      {dragSelesai && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Pakai Rekurensinya' : 'Use the Recurrence'}</div>
          <PrediksiNumerikExercise prompt={numPrompt} target={hitungKombinasi(numN, numK)} umpanBalik={umpanBalik} onBenar={() => setNumBenar(true)} lang={lang} />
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
