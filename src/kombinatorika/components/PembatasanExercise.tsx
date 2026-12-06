import { useState } from 'react'
import type { Pembatasan } from '../lib/pembatasan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PembatasanKursi } from './PembatasanKursi.js'
import { StrukUrutanKursiExercise } from './StrukUrutanKursiExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { PemangkasanCabangExercise } from './PemangkasanCabangExercise.js'
import { PeragaKursi } from './PeragaKursi.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C07 -- "batasan yang mengubah banyaknya pilihan di
 * langkah berikutnya". Node ini menutup Segmen A dan menepati janji C03
 * sendiri (edge [membatasi-validitas], waktu_pengungkapan: "di node yang
 * sama, bukan ditunda"). STRUK di sini adalah SATU-SATUNYA instrumen yang
 * menyentuh keterampilan inti node (urutan pengisian slot demi
 * keseragaman) -- NUM tidak menyentuhnya, sesuai teks korpus.
 */
export interface PembatasanExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly pembatasan: Pembatasan
  readonly strukSeed?: number
  readonly numPrompt: string
  readonly numTarget: number
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly manipUrutanKursi: readonly string[]
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#84): dudukkan orang sendiri. Tanpa prop ini saklar urutan dan pohon statis lama dipakai. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#84), tampil setelah peraga selesai. */
  readonly sesudahPeraga?: readonly string[]
}

export function PembatasanExercise({
  id,
  title,
  description,
  pembatasan,
  strukSeed = 1,
  numPrompt,
  numTarget,
  pgPrompt,
  pgOpsi,
  manipUrutanKursi,
  hints,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: PembatasanExerciseProps) {
  const [peragaLengkap, setPeragaLengkap] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [manipSelesai, setManipSelesai] = useState(false)
  const [hintIndex, setHintIndex] = useState(-1)
  const [showExplanation, setShowExplanation] = useState(false)

  const showNextHint = () => {
    if (hints && hintIndex < hints.length - 1) setHintIndex((prev) => prev + 1)
  }

  return (
    <div
      className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
      data-exercise-id={id}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {manipSelesai && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga ? (
          <PeragaKursi
            pembatasan={pembatasan}
            label={peraga.label}
            pemicu={peraga.pemicu}
            opsiTebakan={peraga.opsiTebakan}
            onLengkap={() => setPeragaLengkap(true)}
            lang={lang}
          />
        ) : (
          <PembatasanKursi pembatasan={pembatasan} lang={lang} />
        )}
        {peragaLengkap && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
      </div>

      <div data-section="struk" className="mt-4">
        <StrukUrutanKursiExercise
          pembatasan={pembatasan}
          seed={strukSeed}
          onSelesai={() => setStrukSelesai(true)}
          lang={lang}
        />
      </div>

      {hints && hints.length > 0 && !strukSelesai && (
        <div className="mt-4">
          {hintIndex >= 0 && (
            <div className="mb-2 space-y-2">
              {hints.slice(0, hintIndex + 1).map((hint, i) => (
                <div
                  key={i}
                  className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200"
                >
                  <strong>{lang === 'id' ? 'Petunjuk' : 'Hint'} {i + 1}:</strong> {hint}
                </div>
              ))}
            </div>
          )}
          {hintIndex < hints.length - 1 && (
            <button
              type="button"
              onClick={showNextHint}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id'
                ? `Tampilkan Petunjuk (${hintIndex + 2}/${hints.length})`
                : `Show Hint (${hintIndex + 2}/${hints.length})`}
            </button>
          )}
        </div>
      )}

      {strukSelesai && (
        <div data-section="num" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Prediksi' : 'Predict'}
          </div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}

      {numBenar && (
        <div data-section="pg" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pilihan Ganda' : 'Multiple Choice'}
          </div>
          <PilihanGandaExercise prompt={pgPrompt} opsi={pgOpsi} onBenar={() => setPgBenar(true)} lang={lang} />
        </div>
      )}

      {pgBenar && (
        <div data-section="manip" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Potong Cabang' : 'Prune Branches'}
          </div>
          <PemangkasanCabangExercise
            pembatasan={pembatasan}
            urutanKursi={manipUrutanKursi}
            onSelesai={() => setManipSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {manipSelesai && explanation && (
        <div data-section="explanation" className="mt-3">
          {!showExplanation ? (
            <button
              type="button"
              onClick={() => setShowExplanation(true)}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id' ? 'Lihat Penjelasan' : 'Show Explanation'}
            </button>
          ) : (
            <div
              role="note"
              className="rounded border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
            >
              {explanation}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
