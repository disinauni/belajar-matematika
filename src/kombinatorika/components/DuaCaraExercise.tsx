import { useState } from 'react'
import { PohonGanda } from './PohonGanda.js'
import { PeragaDuaCaraKartu } from './PeragaDuaCaraKartu.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { UjiDuaCaraExercise } from './UjiDuaCaraExercise.js'
import type { PerbandinganDuaCara } from './UjiDuaCaraExercise.js'
import { IsianDuaCaraExercise } from './IsianDuaCaraExercise.js'
import type { OpsiSlot } from './IsianDuaCaraExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'

/**
 * Komponen utama kom.C17. Gerbang: peraga (ungated) -> DRAG -> STRUK ->
 * BEBAS -> penjelasan (urutan literal korpus). Badge "Lengkap" setelah
 * BEBAS dikirim -- BEBAS tak dinilai otomatis (sah_dengan_utang).
 */
export interface DuaCaraExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly nama: readonly string[]
  readonly k: number
  readonly perbandingan: readonly PerbandinganDuaCara[]
  readonly opsiHimpunan: readonly OpsiSlot[]
  readonly opsiCara: readonly OpsiSlot[]
  readonly bebasPrompt: string
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#90). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function DuaCaraExercise({
  id,
  title,
  description,
  nama,
  k,
  perbandingan,
  opsiHimpunan,
  opsiCara,
  bebasPrompt,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: DuaCaraExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [bebasSelesai, setBebasSelesai] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'
  const labelPanitia = (kunci: string) =>
    (lang === 'id' ? 'Panitia ' : 'Committee ') + '{' + kunci.split(',').map((i) => nama[Number(i)] ?? '?').join(', ') + '}'
  const labelKetua = (kunci: string) => (lang === 'id' ? 'Ketua ' : 'Chair ') + (nama[Number(kunci)] ?? '?')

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
        {bebasSelesai && (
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
          <>
            <PeragaDuaCaraKartu
              label={peraga.label}
              pemicu={peraga.pemicu}
              nama={nama}
              opsiTebakan={peraga.opsiTebakan}
              onDicoba={() => setPeragaDicoba(true)}
              lang={lang}
            />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Dua Pohon, Satu Himpunan' : 'Demo: Two Trees, One Set'}</div>
            <PohonGanda
              nama={nama}
              k={k}
              kiri="panitia-dulu"
              kanan="ketua-dulu"
              judulKiri={lang === 'id' ? 'Cara 1: panitia dulu, lalu ketua' : 'Method 1: committee first, then chair'}
              judulKanan={lang === 'id' ? 'Cara 2: ketua dulu, lalu anggota lain' : 'Method 2: chair first, then the other member'}
              labelCabangKiri={labelPanitia}
              labelCabangKanan={labelKetua}
              lang={lang}
            />
          </>
        )}
      </div>

      <div data-section="drag" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Bandingkan Himpunannya' : 'Compare the Sets'}</div>
        <UjiDuaCaraExercise nama={nama} perbandingan={perbandingan} onSelesai={() => setDragSelesai(true)} lang={lang} />
      </div>

      {dragSelesai && (
        <div data-section="struk" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Susun Kalimat Buktinya' : 'Build the Proof Sentence'}</div>
          <IsianDuaCaraExercise opsiHimpunan={opsiHimpunan} opsiCara={opsiCara} onSelesai={() => setStrukSelesai(true)} lang={lang} />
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
