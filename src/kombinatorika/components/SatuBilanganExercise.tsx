import { useEffect, useState } from 'react'
import type { TripelSimetri } from '../lib/simetri.js'
import { empatNilai } from '../lib/satu-bilangan.js'
import { PeragaEmpatPanel } from './PeragaEmpatPanel.js'
import { PeragaBukaPanel } from './PeragaBukaPanel.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { CocokTripelExercise } from './CocokTripelExercise.js'
import { UjiEmpatSamaExercise } from './UjiEmpatSamaExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'

/**
 * Komponen utama kom.C40 (node penutup). Peraga ungated; gerbang COCOK ->
 * DRAG -> MANIP -> NUM, urutan literal korpus. n dipegang di sini supaya
 * MANIP ("geser n sampai bilangannya 45") membaca penggeser peraga yang
 * sama -- satu penggeser, bukan salinan kedua.
 */
export interface SatuBilanganExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly tripel: readonly TripelSimetri[]
  readonly targetManip: number
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#100). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function SatuBilanganExercise({ id, title, description, tripel, targetManip, numPrompt, numTarget, umpanBalikNum, explanation, lang = 'id', peraga, sesudahPeraga }: SatuBilanganExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [n, setN] = useState(5)
  const [cocokSelesai, setCocokSelesai] = useState(false)
  const [dragSelesai, setDragSelesai] = useState(false)
  const [manipSelesai, setManipSelesai] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const nilai = empatNilai(n).pasangan
  useEffect(() => {
    if (dragSelesai && !manipSelesai && nilai === targetManip) setManipSelesai(true)
  }, [dragSelesai, manipSelesai, nilai, targetManip])
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'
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
        {peraga ? (
          <>
            <PeragaBukaPanel label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} n={n} setN={setN} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Empat Jalan, Satu Bilangan' : 'Demo: Four Ways, One Number'}</div>
            <PeragaEmpatPanel n={n} setN={setN} lang={lang} />
          </>
        )}
      </div>
      <div data-section="cocok" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Cocokkan' : 'Match'}</div>
        <CocokTripelExercise
          tripel={tripel}
          seed={40}
          judulKolom={lang === 'id' ? ['Situasi', 'Bentuk', 'Bilangan'] : ['Situation', 'Form', 'Number']}
          katexKolom={[false, false, false]}
          instruksi={lang === 'id' ? 'Pasangkan tiap situasi dengan bentuk lain dari bilangan yang sama, lalu dengan bilangannya.' : 'Pair each situation with another form of the same number, then with the number itself.'}
          onSelesai={() => setCocokSelesai(true)}
          lang={lang}
        />
      </div>
      {cocokSelesai && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Selalu Sama?' : 'Always Equal?'}</div>
          <UjiEmpatSamaExercise onSelesai={() => setDragSelesai(true)} lang={lang} />
        </div>
      )}
      {dragSelesai && (
        <div data-section="manip" className="mt-4" data-manip-status={manipSelesai ? 'selesai' : 'belum'}>
          <div className={label}>{lang === 'id' ? 'Geser' : 'Slide'}</div>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {lang === 'id' ? `Geser n di peraga di atas sampai keempat panel menunjukkan ${targetManip}.` : `Slide n in the model above until all four panels show ${targetManip}.`}
            <span className="ml-2 text-xs text-slate-500">{lang === 'id' ? `sekarang: n = ${n}, bilangan ${nilai}` : `now: n = ${n}, number ${nilai}`}</span>
          </p>
          {manipSelesai && (
            <p role="status" className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">
              {lang === 'id' ? `n = 10. Empat puluh lima jabat tangan di antara 10 orang, 45 ruas antara 10 titik, 45 di baris 10 segitiga Pascal, 45x² di (1 + x)¹⁰ — satu bilangan, karena satu benda: cara memilih 2 dari 10.` : 'n = 10. Forty-five handshakes among 10 people, 45 segments between 10 points, 45 in row 10 of Pascal’s triangle, 45x² in (1 + x)¹⁰: one number, because one object, the ways to choose 2 out of 10.'}
            </p>
          )}
        </div>
      )}
      {manipSelesai && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Hitung' : 'Compute'}</div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} umpanBalik={umpanBalikNum} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}
      {numBenar && explanation && (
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
