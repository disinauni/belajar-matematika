import { useState } from 'react'
import { notasiIlmiah, ordeDari, periksaEstimasi, superskrip } from '../lib/ledakan.js'

/**
 * Instrumen EST generik (kom.C31, dipakai ulang C32/C37) -- korpus:
 * "orde besaran" dengan toleransi orde. Siswa menebak k pada "sekitar
 * 10^k"; diterima bila |k - orde sebenarnya| <= toleransi. Umpan balik
 * menyebut arah dan besar meleset dalam ORDE, bukan dalam angka.
 */
export interface EstimasiOrdeExerciseProps {
  readonly prompt: string
  readonly log10Sebenarnya: number
  readonly toleransi?: number
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function EstimasiOrdeExercise({ prompt, log10Sebenarnya, toleransi = 1, onBenar, lang = 'id' }: EstimasiOrdeExerciseProps) {
  const [k, setK] = useState('')
  const [hasil, setHasil] = useState<ReturnType<typeof periksaEstimasi> | null>(null)
  const [attempts, setAttempts] = useState(0)
  const benar = hasil?.status === 'tepat'
  return (
    <div data-est-status={benar ? 'benar' : 'belum'} data-est-hasil={hasil?.status ?? ''}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
        <span>{lang === 'id' ? 'sekitar 10 pangkat' : 'about 10 to the'}</span>
        <input
          type="number"
          value={k}
          disabled={benar}
          onChange={(e) => setK(e.target.value)}
          aria-label={lang === 'id' ? 'pangkat sepuluh' : 'power of ten'}
          className="w-20 rounded border border-slate-300 px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800"
        />
        <button
          type="button"
          disabled={benar || k === ''}
          onClick={() => {
            const h = periksaEstimasi(Number.parseInt(k, 10), log10Sebenarnya, toleransi)
            setAttempts((a) => a + 1)
            setHasil(h)
            if (h.status === 'tepat') onBenar?.()
          }}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Periksa' : 'Check'}
        </button>
      </div>
      {hasil && (
        <div
          role={benar ? 'status' : 'alert'}
          className={`mt-2 rounded border px-3 py-2 text-sm ${benar ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' : 'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'}`}
        >
          {benar
            ? lang === 'id'
              ? `Ordenya tepat: nilai sebenarnya ${superskrip(notasiIlmiah(log10Sebenarnya))}, orde ${ordeDari(log10Sebenarnya)}. Untuk pertanyaan "layak atau tidak", itu sudah jawaban yang tepat.`
              : `The order is right: the true value is ${superskrip(notasiIlmiah(log10Sebenarnya, lang))}, order ${ordeDari(log10Sebenarnya)}. For the question "feasible or not", that is already the right answer.`
            : lang === 'id'
              ? `Meleset ${Math.abs(hasil.selisih)} orde — terlalu ${hasil.status === 'terlalu-kecil' ? 'kecil' : 'besar'}, sekitar ${10 ** Math.min(Math.abs(hasil.selisih), 15) >= 1e15 ? 'lebih dari 10¹⁵' : (10 ** Math.abs(hasil.selisih)).toLocaleString('id-ID')} kali lipat.`
              : `Off by ${Math.abs(hasil.selisih)} ${Math.abs(hasil.selisih) === 1 ? 'order' : 'orders'} — too ${hasil.status === 'terlalu-kecil' ? 'small' : 'large'}, by about ${10 ** Math.min(Math.abs(hasil.selisih), 15) >= 1e15 ? 'more than 10¹⁵' : (10 ** Math.abs(hasil.selisih)).toLocaleString('en-US')} times.`}{' '}
          ({attempts} {lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})
        </div>
      )}
    </div>
  )
}
