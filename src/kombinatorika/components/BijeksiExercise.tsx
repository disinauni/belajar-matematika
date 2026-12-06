import { useState } from 'react'
import { PemasanganExercise } from './PemasanganExercise.js'
import { UjiAturanExercise } from './UjiAturanExercise.js'
import type { OpsiAturan } from './UjiAturanExercise.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'
import { PeragaPenontonKursi } from './PeragaPenontonKursi.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { periksaArgumenBijeksi } from '../lib/bijeksi.js'
import type { IdPotonganBijeksi } from '../lib/bijeksi.js'

/**
 * Komponen utama kom.C18. Gerbang: MANIP (gambar pemasangan) -> DRAG
 * (jalankan aturan) -> STRUK (pernyataan bijeksi) -> BEBAS -> penjelasan.
 * Badge "Lengkap" setelah BEBAS dikirim (tak dinilai otomatis).
 */
export interface BijeksiExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly nama: readonly string[]
  readonly k: number
  readonly aturan: readonly OpsiAturan[]
  readonly potongan: readonly PotonganArgumen<IdPotonganBijeksi>[]
  readonly bebasPrompt: string
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#92). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string }
  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function BijeksiExercise({ id, title, description, nama, k, aturan, potongan, bebasPrompt, explanation, lang = 'id', peraga, sesudahPeraga }: BijeksiExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [manipSelesai, setManipSelesai] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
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

      {peraga && (
        <div data-section="peraga" className="mb-4">
          <PeragaPenontonKursi label={peraga.label} pemicu={peraga.pemicu} banyak={20} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
          {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        </div>
      )}

      <div data-section="manip">
        <div className={label}>{lang === 'id' ? 'Gambar Pemasangannya' : 'Draw the Pairing'}</div>
        <PemasanganExercise nama={nama} k={k} onBenar={() => setManipSelesai(true)} lang={lang} />
      </div>

      {manipSelesai && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Jalankan Sebuah Aturan' : 'Run a Rule'}</div>
          <UjiAturanExercise aturan={aturan} nama={nama} onSelesai={() => setDragSelesai(true)} lang={lang} />
        </div>
      )}

      {dragSelesai && (
        <div data-section="struk" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Susun Pernyataannya' : 'Build the Statement'}</div>
          <ArgumenKelasExercise
            potongan={potongan}
            periksa={periksaArgumenBijeksi}
            instruksi={
              lang === 'id'
                ? 'Susun pernyataan yang membuktikan dua kolom sama banyak lewat pemasangan. Klik potongan sesuai urutan — dan tinggalkan yang bukan alasan.'
                : 'Build the statement proving the two columns are equally large through a pairing. Click the pieces in order — and leave out any that is not a reason.'
            }
            onSelesai={() => setStrukSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {strukSelesai && (
        <div data-section="bebas" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Jelaskan' : 'Explain'}</div>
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
