import { useCallback, useMemo, useState } from 'react'
import { acakLangkahDerivasi, periksaUrutanDerivasi } from '../lib/faktorial.js'
import type { LangkahDerivasi } from '../lib/faktorial.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Instrumen STRUK kom.C12: menurunkan 0!=1 dari aturan rekursifnya (4
 * langkah, BUKAN 1-chip -- "satu baris" korpus merujuk singkatnya aljabar,
 * bukan mandat UI 1-elemen; semua STRUK lain di repo ini multi-langkah).
 * Mirror mekanika TurunkanFaktorialExercise.tsx (kom.C11) PERSIS --
 * duplikasi sengaja, presedan berulang di repo ini. Tiap chip dirender via
 * KatexExpr (bukan teks polos) karena ini persamaan sungguhan, bukan angka.
 *
 * Rantai derivasi (non-sirkular, divalidasi Plan agent): (a) 1!=1 adalah
 * FAKTA INDEPENDEN dari kom.C11 (bukan diasumsikan dari 0!=1); (b) aturan
 * rekursif n!=n*(n-1)! diterapkan di n=1; (c) substitusi a ke b; (d)
 * selesaikan untuk 0!.
 */
const LANGKAH_BENAR: readonly LangkahDerivasi[] = [
  { id: 'a', label: '1! = 1' },
  { id: 'b', label: '1! = 1 \\times 0!' },
  { id: 'c', label: '1 = 1 \\times 0!' },
  { id: 'd', label: '0! = 1' },
]

export interface TurunkanBasisExerciseProps {
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function TurunkanBasisExercise({ seed = 1, onSelesai, lang = 'id' }: TurunkanBasisExerciseProps) {
  const bank = useMemo(() => acakLangkahDerivasi(LANGKAH_BENAR, seed), [seed])

  const [urutanKlik, setUrutanKlik] = useState<string[]>([])
  const [salah, setSalah] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [selesai, setSelesai] = useState(false)

  const tersedia = bank.filter((l) => !urutanKlik.includes(l.id))
  const siapPeriksa = urutanKlik.length === LANGKAH_BENAR.length

  const tambah = useCallback((id: string) => {
    setUrutanKlik((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const ulangi = useCallback(() => {
    setUrutanKlik([])
    setSalah(false)
  }, [])

  const periksa = useCallback(() => {
    setAttempts((prev) => prev + 1)
    if (periksaUrutanDerivasi(urutanKlik, LANGKAH_BENAR)) {
      setSelesai(true)
      setSalah(false)
      onSelesai?.()
    } else {
      setSalah(true)
    }
  }, [urutanKlik, onSelesai])

  const labelById = useMemo(() => new Map(LANGKAH_BENAR.map((l) => [l.id, l.label])), [])

  return (
    <div data-struk-derivasi-status={selesai ? 'selesai' : 'berjalan'}>
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {lang === 'id' ? 'Susun langkah derivasinya' : 'Arrange the derivation steps'}
      </div>

      {!selesai && (
        <div className="mb-2 flex flex-wrap gap-1">
          {tersedia.map((l) => (
            <button
              key={l.id}
              type="button"
              data-langkah-id={l.id}
              onClick={() => tambah(l.id)}
              className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              <KatexExpr expr={l.label} />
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
            {i + 1}. <KatexExpr expr={labelById.get(id) ?? id} />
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
