import { useState } from 'react'
import { periksaPilihanPG } from '../lib/pilihan-ganda.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Instrumen PG ("Pilihan Ganda berdistraktor-miskonsepsi") -- pertama kali
 * dibangun di repo ini. Klik opsi -> langsung diperiksa (bukan pilih-lalu-
 * submit terpisah): benar mengunci hijau, salah menampilkan pesan generik
 * tanpa mengungkap opsi yang benar, boleh pilih ulang.
 */
export interface PilihanGandaExerciseProps {
  readonly prompt: string
  readonly opsi: readonly OpsiPG[]
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function PilihanGandaExercise({ prompt, opsi, onBenar, lang = 'id' }: PilihanGandaExerciseProps) {
  const [dipilihSalah, setDipilihSalah] = useState<string | null>(null)
  const [benar, setBenar] = useState(false)
  const [attempts, setAttempts] = useState(0)

  const pilih = (id: string) => {
    if (benar) return
    setAttempts((prev) => prev + 1)
    if (periksaPilihanPG(opsi, id)) {
      setBenar(true)
      setDipilihSalah(null)
      onBenar?.()
    } else {
      setDipilihSalah(id)
    }
  }

  return (
    <div data-pg-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <div className="flex flex-wrap gap-2">
        {opsi.map((o) => {
          const dikunci = benar && o.benar
          const salahDipilih = dipilihSalah === o.id && !benar
          return (
            <button
              key={o.id}
              type="button"
              data-opsi-id={o.id}
              onClick={() => pilih(o.id)}
              disabled={benar}
              className={
                dikunci
                  ? 'rounded border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
                  : salahDipilih
                    ? 'rounded border border-red-400 bg-red-50 px-3 py-1.5 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300'
                    : 'rounded border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }
            >
              {o.teks}
            </button>
          )
        })}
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
              : 'Correct!'
            : lang === 'id'
              ? 'Belum tepat, coba lagi.'
              : 'Not quite, try again.'}{' '}
          {`(${attempts} ${lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})`}
        </div>
      )}
    </div>
  )
}
