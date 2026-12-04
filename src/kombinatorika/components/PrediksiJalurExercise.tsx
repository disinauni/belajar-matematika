import { useState } from 'react'
import { PapanStrategi } from './PapanStrategi.js'
import type { KolomJalur } from './PapanStrategi.js'

/**
 * Instrumen PRED kom.C28 -- korpus: "menurutmu jalur komplemen akan lebih
 * pendek atau lebih panjang? lalu keduanya dijalankan". Prediksi dikunci
 * dulu, baru papan muncul; gerbang lulus setelah kedua jalur dijalankan
 * penuh (PRED menilai pengalaman membandingkan, bukan tebakannya).
 */
type Tebak = 'pendek' | 'panjang'

export function PrediksiJalurExercise({ prompt, jalur, kunci, onSelesai, lang = 'id' }: { prompt: string; jalur: readonly KolomJalur[]; kunci: Tebak; onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [tebak, setTebak] = useState<Tebak | null>(null)
  const [selesai, setSelesai] = useState(false)
  const btn = 'rounded border border-slate-300 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200'
  return (
    <div data-pred-jalur-status={selesai ? 'selesai' : tebak ? 'berjalan' : 'menebak'} data-tebakan={tebak ?? ''}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      {!tebak ? (
        <div className="flex gap-2">
          <button type="button" data-tebak="pendek" className={btn} onClick={() => setTebak('pendek')}>{lang === 'id' ? 'lebih pendek' : 'shorter'}</button>
          <button type="button" data-tebak="panjang" className={btn} onClick={() => setTebak('panjang')}>{lang === 'id' ? 'lebih panjang' : 'longer'}</button>
        </div>
      ) : (
        <>
          <p className="mb-2 text-xs text-slate-500">{lang === 'id' ? `Tebakanmu: komplemen ${tebak === 'pendek' ? 'lebih pendek' : 'lebih panjang'}. Sekarang jalankan keduanya.` : `Your guess: complement is ${tebak === 'pendek' ? 'shorter' : 'longer'}. Now run both.`}</p>
          <PapanStrategi
            jalur={jalur}
            onSemuaSelesai={() => {
              setSelesai(true)
              onSelesai?.()
            }}
            lang={lang}
          />
          {selesai && (
            <div role="status" data-tebakan-tepat={String(tebak === kunci)} className={`mt-2 rounded border px-3 py-2 text-sm ${tebak === kunci ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'}`}>
              {tebak === kunci
                ? lang === 'id' ? 'Tebakanmu tepat.' : 'Your guess was right.'
                : lang === 'id' ? 'Tebakanmu meleset — dan itu pelajarannya: komplemen tidak selalu lebih pendek.' : 'Your guess missed — and that is the lesson: complement is not always shorter.'}{' '}
              {lang === 'id'
                ? 'Komplemen murah kalau yang TIDAK diminta hanya sedikit kasus; di sini yang tidak diminta (0, 1, atau 2 angka 7) justru lebih banyak daripada yang diminta (3 atau 4).'
                : 'Complement is cheap when the side you are NOT asked for has only a few cases; here the side not asked for (0, 1 or 2 sevens) has more cases than the side asked for (3 or 4).'}
            </div>
          )}
        </>
      )}
    </div>
  )
}
