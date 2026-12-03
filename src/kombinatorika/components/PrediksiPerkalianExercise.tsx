import { useCallback, useMemo, useState } from 'react'
import { hitungTotalPerkalian } from '../lib/aturan-perkalian.js'
import type { Kategori } from '../lib/types.js'

/**
 * Instrumen PRED+NUM kom.C03: "kalau warna ketiga ditambahkan, daunnya
 * jadi berapa?" -- dijawab SEBELUM pohonnya ditumbuhkan, diverifikasi
 * mesin. Komponen ini SENGAJA tidak menerima daftarSiswa/tree apa pun,
 * cuma kategoriBaru (dipakai internal untuk menghitung target, tak pernah
 * dirender ke DOM) -- jaminan STRUKTURAL bahwa jawaban tidak bisa bocor
 * lewat cara apa pun, bukan cuma bergantung pada urutan JSX pemanggil.
 */
export interface PrediksiPerkalianExerciseProps {
  readonly kategoriBaru: readonly Kategori[]
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function PrediksiPerkalianExercise({ kategoriBaru, onBenar, lang = 'id' }: PrediksiPerkalianExerciseProps) {
  const [tebakan, setTebakan] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [benar, setBenar] = useState(false)

  const target = useMemo(() => hitungTotalPerkalian(kategoriBaru), [kategoriBaru])

  const handleSubmit = useCallback(() => {
    const angka = Number.parseInt(tebakan, 10)
    setAttempts((prev) => prev + 1)
    if (angka === target) {
      setBenar(true)
      onBenar?.()
    }
  }, [tebakan, target, onBenar])

  return (
    <div data-pred-status={benar ? 'benar' : 'belum'}>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={tebakan}
          onChange={(e) => setTebakan(e.target.value)}
          disabled={benar}
          aria-label={lang === 'id' ? 'Tebakanmu' : 'Your guess'}
          className="w-24 rounded border border-slate-300 px-2.5 py-1.5 text-sm text-slate-800 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={benar || tebakan === ''}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Periksa' : 'Check'}
        </button>
      </div>

      {attempts > 0 && (
        <div
          role={benar ? 'status' : 'alert'}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {benar
            ? lang === 'id'
              ? 'Tepat!'
              : 'Exactly right!'
            : lang === 'id'
              ? 'Belum tepat, coba lagi.'
              : 'Not quite, try again.'}{' '}
          {`(${attempts} ${lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})`}
        </div>
      )}
    </div>
  )
}
