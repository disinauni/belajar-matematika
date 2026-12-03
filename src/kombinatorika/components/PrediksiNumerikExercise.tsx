import { useCallback, useState } from 'react'

/**
 * Instrumen NUM generik -- beda dari PrediksiPerkalianExercise (C03) yang
 * membakukan hitungTotalPerkalian langsung di dalamnya, di sini `target`
 * adalah prop polos supaya dipakai ulang lintas node mana pun yang butuh
 * "tebak angka, diverifikasi mesin" (NUM disebut berulang di banyak node
 * korpus riset). PrediksiPerkalianExercise.tsx TIDAK direfactor untuk
 * memakai ini -- C03 sudah selesai & terverifikasi, duplikasi kecil
 * dibiarkan (presedan sama seperti Fisher-Yates ganda cocok-daun.ts/
 * struk-langkah.ts).
 *
 * `umpanBalik` (kom.C20) opsional: pesan khusus untuk jawaban salah
 * tertentu (mis. jejak indeks mulai 1); null = pesan generik. Tanpa prop
 * ini perilakunya persis seperti sebelumnya.
 */
export interface PrediksiNumerikExerciseProps {
  readonly prompt: string
  readonly target: number
  readonly umpanBalik?: (angka: number) => string | null
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function PrediksiNumerikExercise({ prompt, target, umpanBalik, onBenar, lang = 'id' }: PrediksiNumerikExerciseProps) {
  const [tebakan, setTebakan] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [benar, setBenar] = useState(false)
  const [pesanKhusus, setPesanKhusus] = useState<string | null>(null)

  const handleSubmit = useCallback(() => {
    const angka = Number.parseInt(tebakan, 10)
    setAttempts((prev) => prev + 1)
    if (angka === target) {
      setBenar(true)
      setPesanKhusus(null)
      onBenar?.()
    } else {
      setPesanKhusus(umpanBalik?.(angka) ?? null)
    }
  }, [tebakan, target, umpanBalik, onBenar])

  return (
    <div data-pred-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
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
            : (pesanKhusus ??
              (lang === 'id'
                ? 'Belum tepat, coba lagi.'
                : 'Not quite, try again.'))}{' '}
          {`(${attempts} ${lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})`}
        </div>
      )}
    </div>
  )
}
