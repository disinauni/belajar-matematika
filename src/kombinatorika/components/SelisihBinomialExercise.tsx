import { useState } from 'react'
import { periksaArgumenSelisih, periksaSymSelisih } from '../lib/selisih-binomial.js'
import type { IdPotonganSelisih, StatusSymSelisih } from '../lib/selisih-binomial.js'
import { PeragaSukuMengecil } from './PeragaSukuMengecil.js'
import { PeragaHMengecil } from './PeragaHMengecil.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { IsianSymExercise } from './IsianSymExercise.js'
import { PrediksiNumerikExercise } from './PrediksiNumerikExercise.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'

/** Komponen utama kom.C39. Peraga ungated; gerbang SYM -> NUM -> STRUK (urutan literal korpus). */
const PESAN_SYM: Record<StatusSymSelisih, string> = {
  benar: 'Tepat: 3x² + 3xh + h². Perhatikan syaratnya — kedua bentuk sama untuk SETIAP h ≠ 0. Di h = 0 bentukmu bermakna (3x²), tapi ekspresi aslinya 0/0. Membagi dengan h sah justru karena h ≠ 0.',
  'belum-disederhanakan': 'Setara — tapi masih ada pembagian dengan h, jadi ia tetap tak bermakna di h = 0. Jabarkan (x + h)³, kurangkan x³, lalu bagi setiap suku dengan h.',
  'buang-h2': 'Suku h² hilang. Untuk h kecil ia memang kecil — tapi "kecil" bukan nol, dan ekspresinya berlaku untuk setiap h ≠ 0. Membuangnya butuh alasan, bukan perasaan.',
  'hanya-limit': 'Itu nilai yang DIDEKATI ketika h menuju 0, bukan ekspresinya. Untuk h = 1, ekspresi aslinya 3x² + 3x + 1, bukan 3x².',
  'lupa-bagi': 'Itu (x + h)³ − x³ — belum dibagi h.',
  'lupa-koefisien': 'Koefisiennya hilang. Penjabaran (x + h)³ memakai baris 3 segitiga Pascal: 1, 3, 3, 1 (C22).',
  'tidak-setara': 'Belum setara. Mulai dari (x + h)³ = x³ + 3x²h + 3xh² + h³.',
  'tak-terbaca': 'Ekspresi tidak terbaca. Contoh penulisan: 3x^2 + 3xh + h^2.',
  'peubah-asing': 'Gunakan hanya x dan h.',
}

const PESAN_SYM_EN: Record<StatusSymSelisih, string> = {
  benar: 'Right: 3x² + 3xh + h². Notice the condition: the two forms are equal for EVERY h ≠ 0. At h = 0 your form makes sense (3x²), but the original expression is 0/0. Dividing by h is valid precisely because h ≠ 0.',
  'belum-disederhanakan': 'Equivalent, but there is still a division by h, so it still means nothing at h = 0. Expand (x + h)³, subtract x³, then divide every term by h.',
  'buang-h2': 'The h² term has disappeared. For small h it is indeed small, but "small" is not zero, and the expression holds for every h ≠ 0. Dropping it needs a reason, not a feeling.',
  'hanya-limit': 'That is the value APPROACHED as h goes to 0, not the expression. For h = 1 the original expression is 3x² + 3x + 1, not 3x².',
  'lupa-bagi': 'That is (x + h)³ − x³, not yet divided by h.',
  'lupa-koefisien': 'The coefficients are missing. Expanding (x + h)³ uses row 3 of Pascal’s triangle: 1, 3, 3, 1 (C22).',
  'tidak-setara': 'Not equivalent yet. Start from (x + h)³ = x³ + 3x²h + 3xh² + h³.',
  'tak-terbaca': 'The expression could not be read. An example of how to write it: 3x^2 + 3xh + h^2.',
  'peubah-asing': 'Use only x and h.',
}

export interface SelisihBinomialExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly numPrompt: string
  readonly numTarget: number
  readonly umpanBalikNum: (x: number) => string | null
  readonly potongan: readonly PotonganArgumen<IdPotonganSelisih>[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /** Panggung peraga (#100). Tanpa prop ini alur lama tetap. */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

export function SelisihBinomialExercise({ id, title, description, numPrompt, numTarget, umpanBalikNum, potongan, explanation, lang = 'id', peraga, sesudahPeraga }: SelisihBinomialExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [symBenar, setSymBenar] = useState(false)
  const [numBenar, setNumBenar] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'
  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {strukSelesai && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>
      <div data-section="peraga">
        {peraga ? (
          <>
            <PeragaHMengecil label={peraga.label} pemicu={peraga.pemicu} opsiTebakan={peraga.opsiTebakan} onDicoba={() => setPeragaDicoba(true)} lang={lang} />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Suku yang Mengecil' : 'Demo: Shrinking Terms'}</div>
            <PeragaSukuMengecil lang={lang} />
          </>
        )}
      </div>
      <div data-section="sym" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Jabarkan' : 'Expand'}</div>
        <IsianSymExercise
          prompt={lang === 'id' ? 'Jabarkan dan sederhanakan ((x + h)³ − x³) / h, untuk h ≠ 0.' : 'Expand and simplify ((x + h)³ − x³) / h, for h ≠ 0.'}
          placeholder="3x^2 + ..."
          periksa={(input) => {
            const r = periksaSymSelisih(input)
            return { benar: r.status === 'benar', status: r.status, pesan: (lang === 'id' ? PESAN_SYM : PESAN_SYM_EN)[r.status] }
          }}
          onBenar={() => setSymBenar(true)}
          lang={lang}
        />
      </div>
      {symBenar && (
        <div data-section="num" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Satu Koefisien' : 'One Coefficient'}</div>
          <PrediksiNumerikExercise prompt={numPrompt} target={numTarget} umpanBalik={umpanBalikNum} onBenar={() => setNumBenar(true)} lang={lang} />
        </div>
      )}
      {numBenar && (
        <div data-section="struk" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Alasan, Bukan Perasaan' : 'Reasons, Not Feelings'}</div>
          <ArgumenKelasExercise
            potongan={potongan}
            periksa={periksaArgumenSelisih}
            instruksi={lang === 'id' ? 'Susun argumen mengapa ((x + h)ⁿ − xⁿ)/h makin dekat ke n·xⁿ⁻¹ ketika h mengecil. Tinggalkan potongan yang bukan alasan.' : 'Build the argument for why ((x + h)ⁿ − xⁿ)/h gets closer to n·xⁿ⁻¹ as h gets smaller. Leave out the pieces that are not reasons.'}
            onSelesai={() => setStrukSelesai(true)}
            lang={lang}
          />
        </div>
      )}
      {strukSelesai && explanation && (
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
