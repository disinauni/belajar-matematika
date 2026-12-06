import { useState } from 'react'
import { periksaSymSebaran } from '../lib/sebaran-binomial.js'
import type { StatusSymSebaran } from '../lib/sebaran-binomial.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { PeragaSebaranBinomial } from './PeragaSebaranBinomial.js'
import { PeragaKumpulTembakan } from './PeragaKumpulTembakan.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { PrediksiSebaranExercise } from './PrediksiSebaranExercise.js'
import { IsianSymExercise } from './IsianSymExercise.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'

/**
 * Komponen utama kom.C36 -- satu-satunya node ST di rantai ini. PRED
 * DILARANG; PRED-DIST menggantikannya. Peraga ungated; gerbang
 * PRED-DIST -> SYM -> PG (urutan literal korpus).
 */
const PESAN_SYM: Record<StatusSymSebaran, string> = {
  benar: 'Tepat — C(n, k) mencacah urutan, p^k (1−p)^(n−k) adalah peluang tiap urutan.',
  'tanpa-koefisien': 'Itu peluang SATU urutan tertentu dengan k masuk. Ada berapa urutan seperti itu?',
  'pangkat-tertukar': 'Pangkatnya tertukar: p dipangkatkan banyak MASUK (k), 1 − p dipangkatkan banyak gagal (n − k).',
  'tepi-tak-bermakna': 'Ekspresimu tak terdefinisi di k = 0 atau k = n, padahal peluang 0 masuk dan n masuk jelas ada.',
  'tidak-setara': 'Belum setara. Mulai dari peraga: banyak urutan × peluang tiap urutan.',
  'tak-terbaca': 'Ekspresi tidak terbaca. Contoh penulisan: C(n,k) p^k (1-p)^(n-k), atau n!/(k!(n-k)!) * ...',
  'peubah-asing': 'Gunakan hanya n, k, dan p.',
}

const PESAN_SYM_EN: Record<StatusSymSebaran, string> = {
  benar: 'Right: C(n, k) counts the sequences, and p^k (1−p)^(n−k) is the probability of each sequence.',
  'tanpa-koefisien': 'That is the probability of ONE particular sequence with k hits. How many sequences like that are there?',
  'pangkat-tertukar': 'The powers are swapped: p is raised to the number of HITS (k), 1 − p to the number of misses (n − k).',
  'tepi-tak-bermakna': 'Your expression is undefined at k = 0 or k = n, yet the probabilities of 0 hits and n hits clearly exist.',
  'tidak-setara': 'Not equivalent yet. Start from the model: the number of sequences × the probability of each sequence.',
  'tak-terbaca': 'The expression could not be read. An example of how to write it: C(n,k) p^k (1-p)^(n-k), or n!/(k!(n-k)!) * ...',
  'peubah-asing': 'Use only n, k and p.',
}

export interface SebaranBinomialExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly predN: number
  readonly predP: number
  readonly replikasi: number
  readonly pgPrompt: string
  readonly pgOpsi: readonly OpsiPG[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#98). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function SebaranBinomialExercise({ id, title, description, predN, predP, replikasi, pgPrompt, pgOpsi, explanation, lang = 'id', peraga, sesudahPeraga }: SebaranBinomialExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [predSelesai, setPredSelesai] = useState(false)
  const [symBenar, setSymBenar] = useState(false)
  const [pgBenar, setPgBenar] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'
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
      <div data-section="peraga">
        {peraga && <PeragaKumpulTembakan label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />}
        {peraga && peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        {(!peraga || peragaDicoba) && (
          <div className={peraga ? 'mt-4' : ''} data-sebaran-lama>
            <div className={label}>{lang === 'id' ? 'Peraga: Batang yang Bisa Dibuka' : 'Demo: Bars That Open'}</div>
            <PeragaSebaranBinomial lang={lang} />
          </div>
        )}
      </div>
      <div data-section="pred-dist" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Prediksi Bentuknya' : 'Predict the Shape'}</div>
        <PrediksiSebaranExercise n={predN} p={predP} replikasi={replikasi} onSelesai={() => setPredSelesai(true)} lang={lang} />
      </div>
      {predSelesai && (
        <div data-section="sym" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Tulis Rumusnya' : 'Write the Formula'}</div>
          <IsianSymExercise
            prompt={lang === 'id' ? 'Tulis P(tepat k masuk dari n tembakan) dengan n, k, dan p. Kamu boleh menulis C(n,k).' : 'Write P(exactly k hits out of n shots) using n, k and p. You may write C(n,k).'}
            placeholder="C(n,k) ..."
            periksa={(input) => {
              const r = periksaSymSebaran(input)
              return { benar: r.status === 'benar', status: r.status, pesan: (lang === 'id' ? PESAN_SYM : PESAN_SYM_EN)[r.status] }
            }}
            onBenar={() => setSymBenar(true)}
            lang={lang}
          />
        </div>
      )}
      {symBenar && (
        <div data-section="pg" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Satu Urutan atau Semua?' : 'One Sequence or All?'}</div>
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
            <div role="note" className="rounded border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200">{explanation}</div>
          )}
        </div>
      )}
    </div>
  )
}
