import { useMemo, useState } from 'react'
import { rincikanHimpunan } from '../lib/himpunan.js'
import type { DuaHimpunan } from '../lib/himpunan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PeragaSatukan } from './PeragaSatukan.js'
import { VennDiagram } from './VennDiagram.js'
import { SortirHimpunanExercise } from './SortirHimpunanExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C04 -- "aturan penjumlahan & kasus yang saling
 * lepas". Beda dari C03 (jalan pintas untuk pilihan BERTURUT-TURUT), C04
 * mengajarkan kapan boleh MENJUMLAHKAN dua kelompok: hanya kalau saling
 * lepas. Sortir 3-bin ADALAH pembuktian lepas/tidaknya, bukan cuma latihan
 * klasifikasi -- lihat SortirHimpunanExercise.
 */
export interface AturanPenjumlahanExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly himpunanLepas: DuaHimpunan
  readonly himpunanBeririsan: DuaHimpunan
  readonly sortirScenario: string
  readonly sortirSeed?: number
  readonly numPrompt: string
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /**
   * Panggung peraga (#78): tebak dulu berapa bilangan berbeda setelah
   * kedua kelompok beririsan disatukan, lalu lihat kartunya menumpuk.
   * Dua diagram Venn pembanding baru muncul sesudahnya, karena keduanya
   * sudah menuliskan jawabannya. Tanpa prop ini tampilan lama dipakai.
   */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  readonly sesudahPeraga?: readonly string[]
}

export function AturanPenjumlahanExercise({
  id,
  title,
  description,
  himpunanLepas,
  himpunanBeririsan,
  sortirScenario,
  sortirSeed = 1,
  numPrompt,
  pgPrompt,
  pgOpsi,
  hints,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: AturanPenjumlahanExerciseProps) {
  const [panggungDicoba, setPanggungDicoba] = useState(false)
  const [sortirSelesai, setSortirSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [hintIndex, setHintIndex] = useState(-1)
  const [showExplanation, setShowExplanation] = useState(false)

  const targetNum = useMemo(() => rincikanHimpunan(himpunanBeririsan).ukuranGabungan, [himpunanBeririsan])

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
        {pgBenar && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      {peraga && (
        <div data-section="peraga">
          <PeragaSatukan
            dua={himpunanBeririsan}
            label={peraga.label}
            pemicu={peraga.pemicu}
            opsiTebakan={peraga.opsiTebakan}
            onDicoba={() => setPanggungDicoba(true)}
            lang={lang}
          />
          {panggungDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        </div>
      )}

      {(!peraga || panggungDicoba) && (
      <div data-section="venn-banding" className={`grid gap-4 sm:grid-cols-2 ${peraga ? 'mt-4' : ''}`}>
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pasangan lepas' : 'Disjoint pair'}
          </div>
          <VennDiagram dua={himpunanLepas} lang={lang} />
        </div>
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pasangan beririsan' : 'Overlapping pair'}
          </div>
          <VennDiagram dua={himpunanBeririsan} lang={lang} />
        </div>
      </div>
      )}

      {hints && hints.length > 0 && !sortirSelesai && (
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

      <div data-section="sortir" className="mt-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Kelompokkan' : 'Sort'}
        </div>
        <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{sortirScenario}</p>
        <SortirHimpunanExercise
          dua={himpunanBeririsan}
          seed={sortirSeed}
          onSelesai={() => setSortirSelesai(true)}
          lang={lang}
        />
      </div>

      {sortirSelesai && (
        <div data-section="num" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Prediksi' : 'Predict'}
          </div>
          <PrediksiNumerikExercise prompt={numPrompt} target={targetNum} onBenar={() => setNumBenar(true)} lang={lang} />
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

      {pgBenar && explanation && (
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
