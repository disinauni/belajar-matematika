import { useState } from 'react'
import { generateSemuaSusunan } from '../lib/susunan.js'

/**
 * Instrumen DRAG kom.C11 (cakupan: tuntas, batas_tuntas: 7) -- "mesin
 * membangkitkan SELURUH permutasi untuk n<=7 dan mencocokkan cacahnya"
 * (verbatim korpus) untuk klaim "banyaknya susunan n benda adalah n!".
 * `batas_tuntas` korpus adalah BATAS n (maks 5040 daun), BEDA dari
 * DEFAULT_BATAS_TUNTAS di generate-kombinasi.ts yang membatasi UKURAN
 * HASIL -- jangan tertukar.
 *
 * Memakai ulang generateSemuaSusunan(n,n) dari susunan.ts (kom.C10) --
 * nol fungsi baru. Mesin enumerasi yang C10 pakai untuk MENGHINDARI
 * rumus (tak pernah P(n,r)/r!) sekarang dipakai C11 untuk MEMBUKTIKAN
 * rumus (hitungFaktorial) -- dua kegunaan berbeda dari alat yang sama,
 * bukan kontradiksi.
 *
 * n TETAP (bukan kontrol bebas siswa) -- cukup satu titik uji per
 * desain "Murah" korpus.
 */
export interface UjiTuntasFaktorialExerciseProps {
  readonly n: number
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function UjiTuntasFaktorialExercise({ n, onBenar, lang = 'id' }: UjiTuntasFaktorialExerciseProps) {
  const [tebakan, setTebakan] = useState('')
  const [hasil, setHasil] = useState<{ actual: number; benar: boolean } | null>(null)

  const ujiTuntas = () => {
    const angka = Number.parseInt(tebakan, 10)
    const actual = generateSemuaSusunan(n, n).length
    const benar = angka === actual
    setHasil({ actual, benar })
    if (benar) onBenar?.()
  }

  return (
    <div data-drag-faktorial-status={hasil?.benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Berapa banyak susunan berbeda mungkin untuk ${n} benda berbeda? Mesin akan membangkitkan SELURUH susunan dan mencocokkan tebakanmu.`
          : `How many different arrangements are possible for ${n} distinct objects? The machine will generate ALL arrangements and match your guess.`}
      </p>

      <div className="flex items-center gap-2">
        <input
          type="number"
          value={tebakan}
          onChange={(e) => setTebakan(e.target.value)}
          disabled={hasil?.benar ?? false}
          aria-label={lang === 'id' ? 'Tebakanmu' : 'Your guess'}
          className="w-28 rounded border border-slate-300 px-2.5 py-1.5 text-sm text-slate-800 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
        />
        <button
          type="button"
          onClick={ujiTuntas}
          disabled={(hasil?.benar ?? false) || tebakan === ''}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Uji Tuntas' : 'Exhaustive Test'}
        </button>
      </div>

      {hasil && (
        <div
          role={hasil.benar ? 'status' : 'alert'}
          className={
            hasil.benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {lang === 'id'
            ? `Mesin membangkitkan ${hasil.actual} susunan berbeda. ${hasil.benar ? 'Tebakanmu tepat!' : 'Coba lagi.'}`
            : `The machine generated ${hasil.actual} distinct arrangements. ${hasil.benar ? 'Your guess is exact!' : 'Try again.'}`}
        </div>
      )}
    </div>
  )
}
