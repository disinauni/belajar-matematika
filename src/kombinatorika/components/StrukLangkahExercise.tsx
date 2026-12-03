import { useCallback, useMemo, useState } from 'react'
import { acakLangkah, periksaUrutanStruk } from '../lib/struk-langkah.js'
import type { LangkahStruk } from '../lib/struk-langkah.js'

/**
 * Instrumen STRUK kom.C03: menyusun langkah-langkah pemilihan dari
 * deskripsi situasi. Klik-tambah (bukan drag), konsisten dengan
 * CocokDaunExercise -- lebih mudah diverifikasi Playwright & lebih
 * aksesibel. Beda dari COCOK: menguji URUTAN TEPAT, bukan pasangan.
 */
export interface StrukLangkahExerciseProps {
  readonly langkah: readonly LangkahStruk[]
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function StrukLangkahExercise({ langkah, seed = 1, onSelesai, lang = 'id' }: StrukLangkahExerciseProps) {
  const bank = useMemo(() => acakLangkah(langkah, seed), [langkah, seed])

  const [urutanKlik, setUrutanKlik] = useState<string[]>([])
  const [salah, setSalah] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [selesai, setSelesai] = useState(false)

  const tersedia = bank.filter((l) => !urutanKlik.includes(l.id))
  const siapPeriksa = urutanKlik.length === langkah.length

  const tambah = useCallback((id: string) => {
    setUrutanKlik((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const ulangi = useCallback(() => {
    setUrutanKlik([])
    setSalah(false)
  }, [])

  const periksa = useCallback(() => {
    setAttempts((prev) => prev + 1)
    if (periksaUrutanStruk(urutanKlik, langkah)) {
      setSelesai(true)
      setSalah(false)
      onSelesai?.()
    } else {
      setSalah(true)
    }
  }, [urutanKlik, langkah, onSelesai])

  const labelById = useMemo(() => new Map(langkah.map((l) => [l.id, l.label])), [langkah])

  return (
    <div data-struk-status={selesai ? 'selesai' : 'berjalan'}>
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {lang === 'id' ? 'Susun urutan langkahnya' : 'Arrange the steps in order'}
      </div>

      {!selesai && (
        <div className="mb-2 flex flex-wrap gap-1">
          {tersedia.map((l) => (
            <button
              key={l.id}
              type="button"
              data-langkah-id={l.id}
              onClick={() => tambah(l.id)}
              className="rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}

      <ol className="mb-2 space-y-1">
        {urutanKlik.map((id, i) => (
          <li
            key={id}
            className={
              selesai
                ? 'rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
                : 'rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }
          >
            {i + 1}. {labelById.get(id) ?? id}
          </li>
        ))}
      </ol>

      {!selesai && siapPeriksa && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={periksa}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            {lang === 'id' ? 'Periksa Urutan' : 'Check Order'}
          </button>
          {salah && (
            <button
              type="button"
              onClick={ulangi}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id' ? 'Ulangi' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {salah && !selesai && (
        <div
          role="alert"
          className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300"
        >
          {lang === 'id'
            ? `Belum tepat urutannya. (${attempts} percobaan)`
            : `Order not quite right yet. (${attempts} attempts)`}
        </div>
      )}

      {selesai && (
        <div
          role="status"
          className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300"
        >
          {lang === 'id' ? 'Urutan benar.' : 'Order correct.'}
        </div>
      )}
    </div>
  )
}
